import type { Secret, SecretTrigger } from '@/types/secret'

// ============================================================
// SECRETS, metadata for every hidden discovery.
// The trigger strings document WHERE each one is wired up.
// Rewards are shown to the player when a secret is unlocked.
// ============================================================

function secret(id: string, trigger: SecretTrigger, title: string, reward: string): Secret {
  return { id, trigger, title, reward, discovered: false }
}

export const secrets: Secret[] = [
  secret('secret-moon', 'moon-taps', 'The stubborn moon', 'The moon counted every tap. It likes you back.'),
  secret('secret-footer-star', 'footer-star', 'Tiny footer star', 'The littlest star in the whole world ,  and you still found it.'),
  secret('secret-hold-heart', 'hold-heart', 'Patient heart', 'You held still. The heart remembers being held.'),
  secret('secret-idle', 'idle-stay', 'Still here', 'Still here? I like having you around.'),
  secret('secret-repeat', 'repeat-taps', 'Stubborn tapper', 'You tapped it again. And again. I knew you would.'),
  secret('secret-photo', 'photo-behind', 'Behind the photo', 'Something was hiding behind that memory all along.'),
  secret('secret-quiz-perfect', 'quiz-perfect', 'Certified perfect', 'Not a single wrong answer. I\u2019m bragging about you.'),
  secret('secret-letters-all', 'letters-all', 'Every door opened', 'You opened every envelope. I owe you that many more letters.'),
  secret('secret-page-title', 'page-title', 'You read the title', 'You pay attention to small things. That\u2019s one of the best things about you.'),
  secret('secret-progress', 'progress-tap', 'The quiet counter', 'Even the progress indicator keeps a secret. You found it.'),
  secret('secret-particle', 'particle-tap', 'Dust catcher', 'You caught a piece of dust mid-flight. Unreal.'),
  secret('secret-wife-mode', 'wife-mode', 'Wife Mode', 'Wife mode activated. Your husband is now legally required to be extra obsessed.'),
  secret('secret-museum-hidden', 'museum-hidden', 'A note in the museum', 'Somewhere in the museum, a small note was waiting for you.'),
  secret('secret-cloud', 'cloud-tap', 'Cloud caught', 'You touched a cloud. It was soft, as promised.'),
  secret('secret-final-scene', 'final-scene', 'The last corner', 'Even the final scene keeps one last small secret.'),
  secret('secret-forever', 'forever-hidden', 'Forever', 'You found the word that runs under everything here: forever.'),

  // New experiences
  secret('secret-notebook', 'notebook-all', 'The quiet watcher', 'You read what I notice about you. I notice a lot more.'),
  secret('secret-emergency', 'emergency-kit', 'First rescue', 'You opened your emergency kit. I hope you never truly need it.'),
  secret('secret-jar', 'jar-draw', 'A reason, drawn', 'One reason out of a hundred. There are 99 more in the jar.'),
  secret('secret-jar-empty', 'jar-empty', 'All 100 reasons', 'You drew every reason. You already know the one underneath it all.'),
  secret('secret-future', 'future-peek', 'Looking ahead', 'You looked into the version of the future I keep folded in my pocket.'),
  secret('secret-places', 'places-home', 'You found home', 'Maybe home was never a place. Maybe it was always a person.'),
  secret('secret-door', 'door-open', 'You opened the door', 'If I were there right now, I would stay.'),
  secret('secret-seed', 'seed-grown', 'Something grew', 'You grew something by just being here. That is very you.'),
  secret('secret-garden', 'garden-bloom', 'Her garden bloomed', 'This garden grew because you explored the little world I made for you.'),
  secret('secret-distance', 'distance-button', 'Distance, removed', 'Still illegal to teleport. The love is not, though.'),
  secret('secret-scared-letter', 'scared-letter', 'The honest one', 'You opened the letter I was scared to write. I am braver now.'),
  secret('secret-welcome-back', 'welcome-back', 'Welcome back', 'Welcome back, wife. I saved your place.'),
  secret('secret-goodnight', 'goodnight-time', 'Night watch', 'Good night, wife. Your husband hopes you sleep peacefully.'),
  secret('secret-exit', 'exit-wait', 'Wait\u2026 one more thing', 'One more thing: I am glad you came back.'),
  secret('secret-all', 'all-secrets', 'Every single one', 'You found every secret. Somehow, you\u2019re still my favourite one.'),
]
