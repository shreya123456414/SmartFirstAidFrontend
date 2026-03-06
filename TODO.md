# TODO: Add Voice-Enabled Functionality

## Steps to complete:
- [ ] 1. Update injury-selection-page.tsx - Add microphone icon and speech-to-text for voice search
- [ ] 2. Update search-results-page.tsx - Add speaker icon and text-to-speech for first aid instructions
- [ ] 3. Test the voice functionality

## Implementation Plan:
1. **Injury Selection Page (Voice Search)**
   - Add microphone icon inside search bar
   - Use existing useSpeechToText hook
   - Support en-US for English, hi-IN for Hindi
   - Auto-populate search field and trigger search

2. **Search Results Page (Text-to-Speech)**
   - Add speaker icon to each injury card
   - Use Speech Synthesis API
   - Read step-by-step instructions aloud
   - Stop previous speech before starting new one

## Status: Planning

