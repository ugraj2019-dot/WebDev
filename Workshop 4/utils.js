export default function getScore() {
  return Math.floor(Math.random() * 100) + 1;
}
export function getMessage(score) {
  if (score > 80) {
    return "made for each other";
  } else if (score > 60) {
    return "good match";
  } else {
    return "not a good match";
  }
}
