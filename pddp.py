import json
import random
from datetime import datetime, timedelta

def load_user_data():
    with open("user_data.json", "r") as f:
        return json.load(f)

def event_type_to_stress(event_type: str) -> int:
    mapping = {
        "exam": 95,
        "deadline": 90,
        "meeting": 75,
        "lecture": 65,
        "work": 60,
        "study": 55,
        "exercise": 50,
        "travel": 45,
        "fun": 25,
        "rest": 15
    }
    return mapping.get(event_type.lower(), 10)

def action_recommendation(action: str, hour: int) -> str:
    if action == "DELIVER":
        # Late Night / Early Morning (12 AM - 5 AM)
        if 0 <= hour < 5:
            options = ["Sleep (Highly Recommended)", "Listen to Lo-Fi beats", "Late night debug session", "Deep Work (if awake)", "Read a book"]
        # Morning (5 AM - 8 AM)
        elif 5 <= hour < 8:
            options = ["Morning Jog", "Meditation", "Healthy Breakfast", "Review Lecture Notes"]
        # Standard Day (8 AM - 5 PM) -> Likely between classes
        elif 8 <= hour < 17:
             options = ["Cafeteria chill", "Library nap", "Check tech news", "Casual coding", "Walk around campus"]
        # Evening (5 PM - 9 PM)
        elif 17 <= hour < 21:
            options = ["Gym / Sports", "Gaming with squad", "Hostel shenanigans", "Dinner with friends", "Watch Anime/Series"]
        # Night (9 PM - 12 AM)
        else:
            options = ["Complete Lab Record", "Project Work", "Scroll Memes", "Call a friend", "Prepare for tomorrow"]
            
        return random.choice(options)
    
    mapping = {
        "BLOCK": "Silence notifications. Deep Focus.",
        "PRIORITIZE": "Important tasks only."
    }
    return mapping.get(action, "Take a break.")

def time_based_focus_score(hour: int) -> int:
    if 6 <= hour < 9:
        return 60
    elif 9 <= hour < 12:
        return 95
    elif 12 <= hour < 14:
        return 40
    elif 14 <= hour < 17:
        return 75
    elif 17 <= hour < 20:
        return 50
    elif 20 <= hour < 23:
        return 35
    else:
        return 10

def compute_cls(event_stress: int, screen_time_hours: float, time_score: int) -> int:
    return int((event_stress * 0.5) +
               (screen_time_hours * 10 * 0.3) +
               (time_score * 0.2))

def classify_action(cls: int) -> str:
    if cls >= 75:
        return "BLOCK"
    elif cls >= 40:
        return "PRIORITIZE"
    return "DELIVER"

def main():
    data = load_user_data()
    schedule_data = {}
    current_time = datetime.now().replace(minute=0, second=0, microsecond=0)
    screen_time = data.get("screen_time_hours_today", 2)

    print("\n[PDD] Predictive Digital Detox - Smart Schedule\n")

    for i in range(24):
        time_slot = current_time + timedelta(hours=i)
        hour = time_slot.hour
        stress = 10

        for event in data["events"]:
            start = int(event["time"].split(":")[0])
            duration = event.get("duration", 1)
            pre = event.get("pre_stress", 0)
            post = event.get("post_stress", 0)

            event_stress = event_type_to_stress(event["type"])

            if start <= hour < start + duration:
                stress = event_stress
                break
            if start - pre <= hour < start:
                stress = max(stress, int(event_stress * 0.4))
            if start + duration <= hour < start + duration + post:
                stress = max(stress, int(event_stress * 0.3))

        time_score = time_based_focus_score(hour)
        cls = compute_cls(stress, screen_time, time_score)
        action = classify_action(cls)
        reco = action_recommendation(action, hour)

        timestamp = time_slot.strftime('%I:%M %p')
        schedule_data[timestamp] = {
            "cls": cls,
            "action": action,
            "recommendation": reco
        }

        print(f"{timestamp} — {action} (CLS: {cls})")
        print(f"-> {reco}\n")

    # Save for UI usage
    with open("frontend/public/schedule.json", "w") as f:
        json.dump(schedule_data, f, indent=4)

    print(">> schedule.json updated for UI integration [OK]")

if __name__ == "__main__":
    main()
