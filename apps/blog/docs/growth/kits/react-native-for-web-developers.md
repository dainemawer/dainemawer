# Distribution kit: react-native-for-web-developers

Post: [React Native for Web Developers: 10 Assumptions That Break](https://www.dainemawer.com/react-native-for-web-developers) (2026-11-30). Every fact below comes from the post.

## 1. Channel plan

| Channel | Placement | Day | Link |
| --- | --- | --- | --- |
| Bluesky/X auto-post | `social` line | Mon (on merge) | auto |
| Internal links | shared-typescript-nextjs-expo-monorepo, design-tokens-web-native-agents | Mon | n/a |
| LinkedIn | Text post, link in first comment | Tue 13:00 | https://www.dainemawer.com/react-native-for-web-developers?utm_source=linkedin&utm_medium=social&utm_campaign=react-native-for-web-developers |
| Reddit #1 | r/reactnative | Tue 15:00 | https://www.dainemawer.com/react-native-for-web-developers?utm_source=reddit&utm_medium=community&utm_campaign=react-native-for-web-developers&utm_content=reactnative |
| Newsletters | This Week in React, React Status | Wed | https://www.dainemawer.com/react-native-for-web-developers?utm_source=newsletter&utm_medium=email&utm_campaign=react-native-for-web-developers |
| Reddit #2 | r/ClaudeAI | Thu | https://www.dainemawer.com/react-native-for-web-developers?utm_source=reddit&utm_medium=community&utm_campaign=react-native-for-web-developers&utm_content=claudeai |
| Bluesky/X thread | From takeaways | Thu | https://www.dainemawer.com/react-native-for-web-developers?utm_source=bluesky&utm_medium=social&utm_campaign=react-native-for-web-developers |
| dev.to / Hashnode | Cross-post, canonical set | From Thu 3 Dec | devto / hashnode links from `pnpm --filter blog share` |

Skipping: r/ExperiencedDevs and r/EngineeringManagers (the onboarding angle is one section, not the post), r/webdev (strict self-promo rules, and the post leans native), Changelog News (partly a how-to), Hacker News (small sample, save for a stronger post).

## 2. `social` frontmatter line

```yaml
social: "I gave Claude Code three React Native tasks worded like a web developer would, hover states and all. It made none of the month-one mistakes. What it did miss is what web developers should learn first now."
```

## 3. LinkedIn post

> The usual advice for web developers moving to React Native is a list of browser habits to unlearn. A coding agent now avoids most of them on its own.
>
> I gave Claude Code three React Native tasks worded the way a web developer would ask: "a hover state", "clicking a card", "persist it locally". Six runs. No onClick, no localStorage, no DOM calls, no bare strings, no mapped lists in a ScrollView. The auth token went in SecureStore with a comment explaining why.
>
> What it missed was quieter:
> → Two of three buttons under Apple's 44-point minimum
> → A KeyboardAvoidingView with no offset for the stack header
> → A body text style redefined in the screen instead of shared
>
> None of those crash. All of them show up on a phone faster than in a diff.
>
> A ten-line checklist in AGENTS.md fixed all three, for 23% more spend. It also pushed one run back from boxShadow to older per-platform shadow props.
>
> So I'd change the first month for web developers joining a React Native team: review agent-written screens on a real device against the ten assumptions, instead of writing them from scratch.
>
> How are you onboarding web developers onto React Native now that agents write the first draft?
>
> Link in the first comment.

**First comment:**

> The ten assumptions, the full results table and the checklist caveats: https://www.dainemawer.com/react-native-for-web-developers?utm_source=linkedin&utm_medium=social&utm_campaign=react-native-for-web-developers

## 4. LinkedIn carousel outline

1. React Native for web developers: 10 assumptions that break
2. 1–2: styles don't cascade; every string needs a Text
3. 3–5: flexbox defaults differ; views don't scroll; long lists need FlatList
4. 6–7: no hover or onClick; safe areas and the keyboard are your problem
5. 8–10: no localStorage; screens stay mounted; iOS and Android differ
6. Six Claude Code runs: zero of the month-one mistakes
7. What it missed: small touch targets, keyboard offset, duplicated text styles
8. Checklist in AGENTS.md: fixed all three, +23% cost, one regression
9. Onboarding: review agent screens on a device against the ten
10. Daine Mawer, full post at dainemawer.com

## 5. Reddit

**r/reactnative**

> **Title:** I ran Claude Code on three "web-flavored" React Native tasks. It avoided every beginner mistake and missed the subtle ones
>
> I wanted to know if an agent carries the same browser assumptions a web developer brings to React Native. Three tasks against an Expo Router skeleton (orders list, settings form, product card grid), worded with web habits: "hover state", "clicking a card", "persist locally". Each ran with and without a ten-line AGENTS.md checklist.
>
> Without any guidance:
> - Pressable/onPress, every string in Text, FlatList for 500+ orders, token in SecureStore, useWindowDimensions shortest side for tablet detection
> - But: two buttons roughly 37–39 pt tall (estimated from padding and line height), KeyboardAvoidingView with no keyboardVerticalOffset under a stack header, body text style redefined locally
>
> With the checklist: all three fixed, 23% more cost, and it swapped boxShadow for Platform.select shadow/elevation, which is the older approach.
>
> Small sample, code never run on a device. Write-up with the full table: [link]
>
> What do you see agents get wrong in RN that a diff review misses?

**r/ClaudeAI**

> **Title:** Putting platform warnings in AGENTS.md made Claude Code write older React Native code
>
> Three React Native tasks, run with and without a ten-line checklist in AGENTS.md. The checklist fixed what it named (touch targets, shared text styles, keyboard handling) for 23% more cost and 35% more output tokens.
>
> One rule said iOS and Android differ on shadows. Without it, the agent used boxShadow, which React Native 0.76 added for both platforms. With it, the agent went back to Platform.select with shadow* and elevation.
>
> My takeaway: write rules as checks on the output ("every Pressable is at least 44 points or has hitSlop"), not warnings about the platform. Warnings get interpreted. Checks get satisfied.
>
> Results table: [link]

## 6. Bluesky/X thread

1. I gave Claude Code three React Native tasks worded like a web developer would ask: hover states, "clicking a card", "persist it locally". Six runs. Zero month-one mistakes.
2. No onClick, no localStorage, no DOM calls, no bare strings, no .map() lists. FlatList for 500+ orders. Token in SecureStore.
3. What it missed: buttons under 44 pt, a KeyboardAvoidingView with no header offset, a body text style redefined in the screen. None crash. All show up on a phone.
4. A ten-line AGENTS.md checklist fixed all three for 23% more cost, and pushed one run from boxShadow back to per-platform shadow props.
5. So onboard web devs by having them review agent-written screens on a device against the ten assumptions, not by writing screens from scratch.
6. The ten assumptions and the full table: https://www.dainemawer.com/react-native-for-web-developers?utm_source=bluesky&utm_medium=social&utm_campaign=react-native-for-web-developers

## 7. Newsletter pitches

**This Week in React** (Bluesky/X mention or DM to Sébastien Lorber):

> For the RN section: the ten browser assumptions that break for web developers in React Native, plus a small test showing Claude Code avoids all of them unprompted and still misses touch targets, keyboard offsets and shared text styles. An AGENTS.md checklist fixed those but nudged it from boxShadow back to per-platform shadows. [newsletter link]

**React Status** (reply to an issue email):

> A React Native for web developers guide with a twist: six coding-agent runs made none of the classic web-to-native mistakes, so the post argues the ten assumptions are now review skills. Includes a results table with and without an AGENTS.md checklist. [newsletter link]

## 8. Internal links to add

1. **shared-typescript-nextjs-expo-monorepo.mdx**, line 46.
   - Now: `- **Storage and session handling.** A browser has cookies and `localStorage`. Expo has `expo-secure-store` and `AsyncStorage`, with no cookie jar unless you build one.`
   - New: `- **Storage and session handling.** A browser has cookies and `localStorage`. Expo has `expo-secure-store` and `AsyncStorage`, with no cookie jar unless you build one ([one of ten browser assumptions that break in React Native](/react-native-for-web-developers)).`
2. **design-tokens-web-native-agents.mdx**, line 121.
   - Now: `- Units and font scaling. A web `rem` follows the browser's root font size.`
   - New: `- Units and font scaling. A web `rem` follows the browser's root font size, and it's [one of several web assumptions that don't survive the move to React Native](/react-native-for-web-developers).`

## 9. Cross-post

Yes, dev.to and Hashnode, from 2026-12-03 (publish + 3 days). Run `pnpm --filter blog crosspost react-native-for-web-developers`.

## Do these three first

1. Add the two internal links in section 8, so the post isn't an orphan.
2. Post the r/reactnative draft on Tuesday at 15:00.
3. Send the This Week in React mention on Wednesday.
