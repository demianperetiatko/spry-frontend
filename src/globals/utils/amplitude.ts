import * as amplitude from '@amplitude/unified';

interface AmplitudeEvent {
  eventName: string;
  eventProperties?: object;
}

const initAmplitude = () => {
  if (import.meta.env.VITE_APP_ENV !== 'production') return;
  if (!import.meta.env.VITE_AMPLITUDE_API_KEY) return;

  amplitude.initAll(import.meta.env.VITE_AMPLITUDE_API_KEY, {
    analytics: {
      autocapture: {
        attribution: true,
        fileDownloads: true,
        formInteractions: true,
        pageViews: true,
        sessions: true,
        elementInteractions: true,
        networkTracking: true,
        webVitals: true,
        frustrationInteractions: true,
      },
    },
  });
};

const logEventObject = (event: AmplitudeEvent) => {
  amplitude.track(event.eventName, event.eventProperties);
};

const logEvent = (eventName: string, eventProperties?: object) => {
  amplitude.track(eventName, eventProperties);
};

export { initAmplitude, logEvent, logEventObject };
