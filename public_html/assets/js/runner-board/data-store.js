// Internal module-scoped variables
let runners = [];
let coaches = [];
let plans = [];

// Runners
export function getRunners() {
  return runners;
}
export function setRunners(data) {
  runners = data;
}

// Coaches
export function getCoaches() {
  return coaches;
}
export function setCoaches(data) {
  coaches = data;
}

// Plans
export function getPlans() {
  return plans;
}
export function setPlans(data) {
  plans = data;
}
