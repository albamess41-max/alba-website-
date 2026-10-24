import { WEEKLY_MENU, type Day, type Meal } from "./content";

/* "Today" means today in Kochi, whatever the visitor's own clock says.
   On Sunday (no service) the next served day is Monday. */
const ORDER: (Day | null)[] = [null, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function todayInKochi(now = new Date()) {
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const dow = ist.getDay();
  const isSunday = dow === 0;
  const day = (ORDER[dow] ?? "Monday") as Day;
  return { day, isSunday, date: ist, menu: WEEKLY_MENU.find((w) => w.day === day)! };
}

/* The part of the day in Kochi, and the meal that belongs to it.
   Breakfast until 10:30, lunch until 16:00, then dinner. */
export type DayPart = "morning" | "midday" | "evening";
export function mealNow(now = new Date()): { part: DayPart; meal: Meal } {
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const minutes = ist.getHours() * 60 + ist.getMinutes();
  if (minutes < 10 * 60 + 30) return { part: "morning", meal: "Breakfast" };
  if (minutes < 16 * 60) return { part: "midday", meal: "Lunch" };
  return { part: "evening", meal: "Dinner" };
}
