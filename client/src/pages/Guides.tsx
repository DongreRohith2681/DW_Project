import type { SetupGuide } from '../types'
import { Link } from 'react-router-dom'
import androidSettings from '../assets/hero.png'

export const GUIDES: SetupGuide[] = [
  {
    id: 'android-digital-wellbeing',
    title: 'Configure Digital Wellbeing on Android',
    description: 'Set up screen time limits, app timers, focus mode and bedtime mode on your Android device.',
    category: 'Screen Time Management',
    introduction: 'Android Digital Wellbeing is a built-in tool that helps you understand your digital habits and set boundaries for healthier technology use.',
    whyUseful: 'Helps you track app usage, set daily limits for distracting apps, enable Focus Mode to pause apps, and establish a bedtime routine.',
    requirements: ['Android 9 (Pie) or newer', 'Google Digital Wellbeing app (built-in on most devices)', 'Google account (optional)'],
    steps: [
      {
        step: 1,
        title: 'Open Digital Wellbeing',
        description: 'Go to Settings > Digital Wellbeing & parental controls. If not installed, download from Google Play Store.',
        screenshot: androidSettings,
        screenshotAlt: 'Privacy-safe illustrative Android settings screen with Digital Wellbeing highlighted.',
        screenshotPlaceholder: 'Illustrative screenshot — no personal information',
      },
      {
        step: 2,
        title: 'Review Your Dashboard',
        description: 'Review your app usage for the day. Note which apps consume the most time.',
        screenshot: androidSettings,
        screenshotAlt: 'Privacy-safe illustrative dashboard showing generic app usage categories.',
        screenshotPlaceholder: 'Illustrative screenshot — generic sample data only'
      },
      {
        step: 3,
        title: 'Set App Timers',
        description: 'Tap on any app to set a daily timer. When time is up, the app icon grayed out.',
        screenshot: androidSettings,
        screenshotAlt: 'Privacy-safe illustrative app timer settings screen.',
        screenshotPlaceholder: 'Illustrative screenshot — generic sample data only'
      },
      {
        step: 4,
        title: 'Enable Focus Mode',
        description: 'Select distracting apps to pause. Notifications from these apps are silenced.',
        screenshot: androidSettings,
        screenshotAlt: 'Privacy-safe illustrative Focus Mode app selection screen.',
        screenshotPlaceholder: 'Illustrative screenshot — no personal information'
      },
      {
        step: 5,
        title: 'Set Bedtime Mode',
        description: 'Schedule bedtime mode to silence notifications and turn screen grayscale at night.',
        screenshot: androidSettings,
        screenshotAlt: 'Privacy-safe illustrative bedtime schedule screen.',
        screenshotPlaceholder: 'Illustrative screenshot — generic schedule only'
      },
    ],
    expectedResult: 'You will have app time limits, Focus Mode for distractions, and Bedtime Mode for better sleep hygiene.',
    commonProblems: [
      'Digital Wellbeing not visible in Settings - check if your device manufacturer supports it',
      'App timers not working - ensure you granted usage access permission',
      'Bedtime mode not activating - verify your sleep schedule is set correctly',
    ],
    troubleshooting: [
      'Go to Settings > Apps > Digital Wellbeing > Permissions and ensure "Usage Access" is enabled',
      'Restart your device after enabling Focus Mode for the first time',
      'Check that Do Not Disturb is not overriding Bedtime Mode settings',
    ],
    estimatedTime: '10-15 minutes',
    difficulty: 'Beginner',
  },
  {
    id: 'windows-focus-sessions',
    title: 'Configure Focus Sessions on Windows',
    description: 'Set up Focus Sessions in Windows 11 Clock app for Pomodoro-style work blocks.',
    category: 'Focus and Productivity',
    introduction: 'Focus Sessions is a built-in Windows 11 feature in the Clock app that helps you concentrate using timed work sessions with progress tracking.',
    whyUseful: 'Combines Pomodoro timer, Spotify integration for background music, and Microsoft To Do integration to track study tasks.',
    requirements: ['Windows 11', 'Clock app (built-in)', 'Microsoft account (optional, for task sync)'],
    steps: [
      {
        step: 1,
        title: 'Open Clock App',
        description: 'Click Start and search for "Clock". Open the Clock app.',
        screenshotPlaceholder: 'Windows Start menu with Clock app highlighted',
      },
      {
        step: 2,
        title: 'Navigate to Focus Sessions',
        description: 'Click "Focus sessions" in the left sidebar of the Clock app.',
        screenshotPlaceholder: 'Clock app sidebar showing Focus Sessions option',
      },
      {
        step: 3,
        title: 'Set Session Duration',
        description: 'Choose a session duration (default 30 minutes, or set custom time between 5-120 minutes).',
        screenshotPlaceholder: 'Session duration slider',
      },
      {
        step: 4,
        title: 'Link Microsoft To Do',
        description: 'Sign in with your Microsoft account to sync tasks from Microsoft To Do.',
        screenshotPlaceholder: 'Microsoft To Do sync screen',
      },
      {
        step: 5,
        title: 'Add Background Music',
        description: 'Optionally link Spotify to play focus music during sessions.',
        screenshotPlaceholder: 'Spotify integration screen',
      },
      {
        step: 6,
        title: 'Start Your Session',
        description: 'Click Start to begin your focus session. The app will block notifications during focus time.',
        screenshotPlaceholder: 'Active focus session timer',
      },
    ],
    expectedResult: 'You will be able to run focused work sessions with task tracking and optional background music.',
    commonProblems: [
      'Focus Sessions not available - ensure you are on Windows 11, not Windows 10',
      'Tasks not syncing - sign in with the same Microsoft account in both Clock and To Do apps',
      'Notifications not blocked - ensure Focus Assist is enabled in Settings',
    ],
    troubleshooting: [
      'Update Windows to the latest version to access Focus Sessions',
      'Check Settings > System > Notifications > Focus Assist to configure which apps can break through',
      'Reset the Clock app via Settings > Apps > Installed apps > Clock > Advanced options',
    ],
    estimatedTime: '5-10 minutes',
    difficulty: 'Beginner',
  },
  {
    id: 'browser-blocker-setup',
    title: 'Install and Configure a Browser Distraction Blocker',
    description: 'Install uBlock Origin or LeechBlock NG to block distracting websites during study time.',
    category: 'Focus and Productivity',
    introduction: 'Browser distraction blockers help you stay focused by blocking time-wasting websites during study sessions.',
    whyUseful: 'Prevents access to social media and entertainment sites while studying. Lightweight, free, and works directly in your browser.',
    requirements: ['Web browser (Chrome, Firefox, Edge, or Safari)', 'uBlock Origin or LeechBlock NG extension'],
    steps: [
      {
        step: 1,
        title: 'Choose Your Blocker',
        description: 'Select uBlock Origin for ad/tracker blocking, or LeechBlock NG for time-based website blocking.',
        screenshotPlaceholder: 'Browser extension store page',
      },
      {
        step: 2,
        title: 'Install the Extension',
        description: 'Visit the Chrome Web Store or Firefox Add-ons site and install your chosen blocker.',
        screenshotPlaceholder: 'Extension installation confirmation',
      },
      {
        step: 3,
        title: 'Add Sites to Block List',
        description: 'Enter distracting websites (e.g., reddit.com, youtube.com, tiktok.com) into the block list.',
        screenshotPlaceholder: 'Block list configuration screen',
      },
      {
        step: 4,
        title: 'Set Time Limits',
        description: 'Configure when blocks are active (e.g., weekdays 9 AM - 5 PM for study hours).',
        screenshotPlaceholder: 'Time schedule configuration screen',
      },
      {
        step: 5,
        title: 'Test Your Setup',
        description: 'Try visiting a blocked site to verify the blocker is working correctly.',
        screenshotPlaceholder: 'Blocked page notification screen',
      },
    ],
    expectedResult: 'Distracting websites will be blocked during your scheduled study times, helping you maintain focus.',
    commonProblems: [
      'Blocker not working in incognito mode - enable extension in incognito settings',
      'Sites still loading - verify you entered the correct domain (e.g., "reddit.com", not "www.reddit.com")',
      'Extension disabled - check that the blocker icon is active in your toolbar',
    ],
    troubleshooting: [
      'Right-click the extension icon > "Manage extension" > enable "Allow in incognito"',
      'Clear browser cache and restart if changes do not take effect',
      'Verify the extension is not paused - check the extension icon color',
    ],
    estimatedTime: '5-10 minutes',
    difficulty: 'Beginner',
  },
]

export function GuidesPage() {
  return (
    <section className="flex-1 bg-gray-500">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-black mb-6">Setup Guides</h1>
          <p className="text-black mb-3 max-w-xl">
           Student-written, concise instructions for setting up digital wellness tools on everyday devices.
         </p>
         <p className="mb-8 max-w-2xl text-sm text-black">Screenshots are illustrative and privacy-safe: they use generic sample data and never include names, emails, notifications, or account details.</p>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
          {GUIDES.map((guide) => (
            <Link to={`/guides/${guide.id}`} key={guide.id} className="block rounded-xl border border-border/60 bg-white p-6 hover:shadow-md transition-shadow">
              <div className="mb-4">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold text-primary-600 bg-primary-50 border border-primary-100">
                  {guide.difficulty}
                </span>
                <span className="ml-2 inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold text-black bg-muted border border-border/40">
                  {guide.estimatedTime}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">{guide.title}</h3>
              <p className="text-sm text-black mb-4 line-clamp-2">{guide.description}</p>
              <div className="mt-4 pt-4 border-t border-border/40">
                <p className="text-xs text-black">
                  <strong>Category:</strong> {guide.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}