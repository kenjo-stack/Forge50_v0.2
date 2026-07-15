// ==========================================
// ⚒ FORGE50 v0.3
// Official Workout Database
// ==========================================

const appData = {

    profile: {
        name: "Kenjo",
        age: 50,
        height: 180,
        weight: 81.6,
        goal: "Upper Body Hypertrophy Specialization"
    },

    weeklyVolume: {
        chest: 20,
        back: 18,
        shoulders: 12,
        triceps: 12,
        biceps: 8,
        legs: 9,
        abs: 6
    },

    workouts: {

        // ======================================
        // SUNDAY
        // ======================================

        sunday: {

            title: "Sunday",

            focus: [
                "Chest",
                "Side / Rear Shoulders",
                "Triceps",
                "Abs"
            ],

            exercises: [

                {
                    id: "incline_db_press",
                    name: "Incline Dumbbell Press",
                    sets: 4,
                    reps: "6-10",
                    rir: 2,
                    rest: "2-3 min"
                },

                {
                    id: "flat_machine_press",
                    name: "Flat Machine Chest Press",
                    sets: 3,
                    reps: "8-10",
                    rir: 2,
                    rest: "2 min"
                },

                {
                    id: "high_to_low_cable_fly",
                    name: "High-to-Low Cable Fly",
                    sets: 3,
                    reps: "12-15",
                    rir: 1,
                    rest: "60 sec"
                },

                {
                    id: "pec_deck_fly",
                    name: "Pec Deck Fly",
                    sets: 2,
                    reps: "12-15",
                    rir: 1,
                    rest: "60 sec"
                },

                {
                    id: "cable_lateral_raise",
                    name: "Cable Lateral Raise",
                    sets: 3,
                    reps: "12-15",
                    rir: 1,
                    rest: "60 sec"
                },

                {
                    id: "reverse_pec_deck",
                    name: "Reverse Pec Deck",
                    sets: 3,
                    reps: "12-15",
                    rir: 1,
                    rest: "60 sec"
                },

                {
                    id: "overhead_rope_extension",
                    name: "Overhead Rope Extension",
                    sets: 3,
                    reps: "10-12",
                    rir: 1,
                    rest: "75 sec"
                },

                {
                    id: "rope_pushdown",
                    name: "Rope Pushdown",
                    sets: 3,
                    reps: "12-15",
                    rir: 1,
                    rest: "75 sec"
                },

                {
                    id: "cable_crunch",
                    name: "Cable Crunch",
                    sets: 3,
                    reps: "15-20",
                    rir: 1,
                    rest: "45 sec"
                },

                {
                    id: "hanging_knee_raise",
                    name: "Hanging Knee Raise",
                    sets: 3,
                    reps: "12-15",
                    rir: 1,
                    rest: "45 sec"
                }

            ]

        },

        // ======================================
        // TUESDAY
        // ======================================

        tuesday: {

            title: "Tuesday",

            focus: [
                "Back",
                "Biceps"
            ],

            exercises: [

                {
                    id: "weighted_pullup",
                    name: "Weighted Pull-Up",
                    sets: 4,
                    reps: "6-8",
                    rir: 2,
                    rest: "2-3 min"
                },

                {
                    id: "chest_supported_row",
                    name: "Chest-Supported Row",
                    sets: 4,
                    reps: "8-10",
                    rir: 2,
                    rest: "2 min"
                },

                {
                    id: "neutral_grip_lat_pulldown",
                    name: "Neutral-Grip Lat Pulldown",
                    sets: 3,
                    reps: "10-12",
                    rir: 1,
                    rest: "90 sec"
                },

                {
                    id: "seated_cable_row",
                    name: "Seated Cable Row",
                    sets: 3,
                    reps: "12-15",
                    rir: 1,
                    rest: "90 sec"
                },

                {
                    id: "incline_db_curl",
                    name: "Incline Dumbbell Curl",
                    sets: 2,
                    reps: "8-12",
                    rir: 1,
                    rest: "75 sec"
                },

                {
                    id: "hammer_curl",
                    name: "Hammer Curl",
                    sets: 2,
                    reps: "10-12",
                    rir: 1,
                    rest: "75 sec"
                }

            ]

        },        // ======================================
        // WEDNESDAY
        // ======================================

        wednesday: {

            title: "Wednesday",

            focus: [
                "Shoulders",
                "Chest",
                "Triceps"
            ],

            exercises: [

                // SHOULDERS

                {
                    id: "seated_db_press",
                    name: "Seated Dumbbell Press",
                    sets: 4,
                    reps: "8-10",
                    rir: 2,
                    rest: "2 min"
                },

                {
                    id: "cable_lateral_raise_wed",
                    name: "Cable Lateral Raise",
                    sets: 2,
                    reps: "12-15",
                    rir: 1,
                    rest: "60 sec"
                },

                // CHEST

                {
                    id: "incline_smith_press",
                    name: "Incline Smith Press",
                    sets: 4,
                    reps: "8-10",
                    rir: 2,
                    rest: "2 min"
                },

                {
                    id: "machine_fly",
                    name: "Machine Fly",
                    sets: 4,
                    reps: "12-15",
                    rir: 1,
                    rest: "60 sec"
                },

                // TRICEPS

                {
                    id: "weighted_dips",
                    name: "Weighted Dips",
                    sets: 3,
                    reps: "8-10",
                    rir: 1,
                    rest: "90 sec"
                },

                {
                    id: "overhead_cable_extension",
                    name: "Overhead Cable Extension",
                    sets: 3,
                    reps: "10-12",
                    rir: 1,
                    rest: "75 sec"
                }

            ]

        },

        // ======================================
        // FRIDAY
        // ======================================

        friday: {

            title: "Friday",

            focus: [
                "Back",
                "Biceps",
                "Legs"
            ],

            exercises: [

                // BACK

                {
                    id: "chest_supported_row_fri",
                    name: "Chest-Supported Row",
                    sets: 2,
                    reps: "8-10",
                    rir: 1,
                    rest: "2 min"
                },

                {
                    id: "wide_grip_lat_pulldown",
                    name: "Wide-Grip Lat Pulldown",
                    sets: 2,
                    reps: "10-12",
                    rir: 1,
                    rest: "2 min"
                },

                // BICEPS

                {
                    id: "ez_bar_curl",
                    name: "EZ-Bar Curl",
                    sets: 2,
                    reps: "8-10",
                    rir: 1,
                    rest: "75 sec"
                },

                {
                    id: "incline_db_curl_fri",
                    name: "Incline Dumbbell Curl",
                    sets: 2,
                    reps: "10-12",
                    rir: 1,
                    rest: "75 sec"
                },

                // LEGS

                {
                    id: "romanian_deadlift",
                    name: "Romanian Deadlift",
                    sets: 3,
                    reps: "8-10",
                    rir: 1,
                    rest: "2 min"
                },

                {
                    id: "leg_press",
                    name: "Leg Press",
                    sets: 4,
                    reps: "10-12",
                    rir: 1,
                    rest: "2 min"
                },

                {
                    id: "seated_leg_curl",
                    name: "Seated Leg Curl",
                    sets: 2,
                    reps: "12-15",
                    rir: 1,
                    rest: "75 sec"
                }

            ]

        }

    }

};