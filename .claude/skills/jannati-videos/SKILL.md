---
name: jannati-videos
description: استعملها عند أي شغل على فيديوهات السوشيال لتطبيق «جنّتي الصغيرة» للشيخ علاء المطوري — «حضّر فيديو»، «حضّر فيديوهات أسبوع»، الغلاف، صوت جنّتي، الجدولة والنشر بـ Metricool، أرقام المشاهدات. Use for making, scheduling or reviewing the social videos (Instagram, TikTok, YouTube Shorts) of the kids app «جنّتي الصغيرة».
---

# فيديوهات جنّتي الصغيرة

The rules live in `CLAUDE.md`, section «📱 فيديوهات السوشيال»: read it first, it has the voice id, cover, style, caption and checklist. This file is only the order of work. If the owner changes a rule, edit CLAUDE.md, not a copy here.

Reply to the owner in Iraqi Arabic, short. He knows YouTube and Metricool; do not explain them.

## Steps

1. **What exists.** Metricool `getScheduledPosts` (brand 8628808, timezone Asia/Dubai, from 2026-12-08 to two months ahead). Note the features already covered and the last pending date.
2. **Days.** Continue the pattern of the pending posts. Since 2026-12-15 it is ONE video a week: Tuesday, now 22:00 Asia/Dubai = 9 pm Baghdad. CLAUDE.md also mentions 3 a week (Sat/Mon/Wed); if he asks for «فيديوهات أسبوع», ask once: one or three?
3. **Topic.** One feature not covered yet, that suits every madhhab. Open the real app and check the feature exists and works before writing about it.
4. **Script.** Iraqi dialect, 25–30 s: hook, what the child does, what he gains, fixed ending. No verse or narration unless its exact text comes from the app or the owner.
5. **Voice.** ElevenLabs, the fixed voice and flow in CLAUDE.md. One generation costs credits: do not repeat a call to retry it.
6. **Video.** First frame = the cover. Real screenshots of the app (Playwright), cuts timed to the voice.
7. **Check.** Extract frames and look at them: the first frame, one per scene, the last card. Confirm there is an audio track, 1080×1920, no cut-off Arabic. Go through the checklist in CLAUDE.md line by line.
8. **Show him the video and caption, and wait for his yes.** Never schedule before it.
9. **Schedule.** Put the mp4 in `social/` on `main` for a public URL, schedule in Metricool with `videoCoverMilliseconds` 300, then read the post back and confirm the media is on static.metricool.com and all three networks are pending.
10. **Clean up.** Send him the mp4 so he can keep it, then `git rm` it from `social/`. No videos stay in the repo.
11. **Report.** What was scheduled, day and Baghdad time, and anything not checked.

## Friday views

He sends screenshots from the three accounts. Compare videos with each other, say which hook or topic worked, and suggest one change for the next video. Do not guess numbers that are not in the picture.
