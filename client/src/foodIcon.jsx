import {
    Apple, Avocado, Banana, Beef, CakeSlice, Candy, Carrot, Cheese, Cherry, Citrus, Coffee, Cookie,
    Drumstick, Egg, Fish, Hamburger, IceCreamCone, Milk, Nut, Pizza, Salad, Shrimp, Soup, Utensils, Wheat,
} from 'lucide-react'

// The first match wins, so 'pineapple' has to come before 'apple'.
// Lucide has no pineapple, berry, rice or pasta icon, so those use the closest one.
const FOOD_ICONS = [
    { words: ['pineapple'], icon: Utensils },
    { words: ['apple'], icon: Apple },
    { words: ['banana'], icon: Banana },
    { words: ['orange', 'tangerine'], icon: Citrus },
    { words: ['strawberr', 'berry', 'berries'], icon: Cherry },
    { words: ['avocado'], icon: Avocado },
    { words: ['egg'], icon: Egg },
    { words: ['burger'], icon: Hamburger },
    { words: ['chicken', 'turkey'], icon: Drumstick },
    { words: ['beef', 'steak', 'pork', 'bacon'], icon: Beef },
    { words: ['shrimp'], icon: Shrimp },
    { words: ['fish', 'salmon', 'tuna'], icon: Fish },
    { words: ['rice'], icon: Soup },
    { words: ['bread', 'toast', 'bagel', 'tortilla'], icon: Wheat },
    { words: ['pasta', 'spaghetti', 'noodle'], icon: Soup },
    { words: ['pizza'], icon: Pizza },
    { words: ['milk', 'yogurt'], icon: Milk },
    { words: ['cheese'], icon: Cheese },
    { words: ['carrot'], icon: Carrot },
    { words: ['salad', 'lettuce', 'spinach', 'broccoli', 'kale'], icon: Salad },
    { words: ['coffee'], icon: Coffee },
    { words: ['ice cream'], icon: IceCreamCone },
    { words: ['cookie'], icon: Cookie },
    { words: ['cake'], icon: CakeSlice },
    { words: ['chocolate', 'candy'], icon: Candy },
    { words: ['peanut', 'almond', 'nut'], icon: Nut },
]

export function getFoodIcon(name) {
    const text=String(name).toLowerCase()
    const match=FOOD_ICONS.find((entry)=>entry.words.some((word)=>text.includes(word)))
    const Icon=match ? match.icon : Utensils
    return <Icon size={24} />
}
