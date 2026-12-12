// Copy. generatePost(creator, temperature, mood) returns the creator’s quote for the feed and profile.
export function generatePost(creator, temp, mood) {
  return creator.moods[mood] ?? "Melted. Gone but not forgotten.";
}
