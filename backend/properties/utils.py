from math import radians, sin, cos, sqrt, atan2

DEFAULT_CAMPUS = {
    "id": "srkr",
    "name": "SRKR Engineering College, Bhimavaram",
    "lat": 16.544900,
    "lng": 81.521200,
}

CAMPUS_PRESETS = [
    DEFAULT_CAMPUS,
    {
        "id": "vishnu",
        "name": "Vishnu Institute of Technology, Bhimavaram",
        "lat": 16.566000,
        "lng": 81.522500,
    },
    {
        "id": "klu",
        "name": "KL University, Vijayawada",
        "lat": 16.441900,
        "lng": 80.622600,
    },
    {
        "id": "vitap",
        "name": "VIT-AP University, Amaravati",
        "lat": 16.494500,
        "lng": 80.499200,
    },
    {
        "id": "jntuh",
        "name": "JNTUH, Hyderabad",
        "lat": 17.493300,
        "lng": 78.391400,
    },
]


def calculate_distance(lat1, lon1, lat2, lon2):
    """Return great-circle distance in kilometres using the Haversine formula."""
    R = 6371

    dlat = radians(lat2 - lat1)
    dlon = radians(lon2 - lon1)

    a = (
        sin(dlat / 2) ** 2
        + cos(radians(lat1))
        * cos(radians(lat2))
        * sin(dlon / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))
    return round(R * c, 2)


def estimate_travel_times(distance_km):
    """Estimate walking (~4.8 km/h) and two-wheeler/auto (~24 km/h) minutes."""
    if distance_km is None:
        return {"walk_minutes": None, "bike_minutes": None}
    walk_minutes = max(1, round((distance_km / 4.8) * 60))
    bike_minutes = max(1, round((distance_km / 24.0) * 60))
    return {
        "walk_minutes": walk_minutes,
        "bike_minutes": bike_minutes,
    }
