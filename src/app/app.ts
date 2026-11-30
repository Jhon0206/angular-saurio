import { Component, VERSION } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface SystemDetail {
  label: string;
  value: string;
  description: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly angularVersion = VERSION.full;
  protected readonly systemDetails = this.getSystemDetails();

  private getSystemDetails(): SystemDetail[] {
    const userAgent = typeof navigator === 'undefined' ? '' : navigator.userAgent;
    const browserPatterns: [RegExp, string][] = [
      [/Edg(?:e|A|iOS)?\/([\d.]+)/, 'Microsoft Edge'],
      [/OPR\/([\d.]+)/, 'Opera'],
      [/Firefox\/([\d.]+)/, 'Mozilla Firefox'],
      [/Chrome\/([\d.]+)/, 'Google Chrome'],
      [/Version\/([\d.]+).*Safari/, 'Safari'],
    ];
    const browser = browserPatterns
      .map(([pattern, name]) => ({ match: userAgent.match(pattern), name }))
      .find((result) => result.match);
    const operatingSystem = /Windows/i.test(userAgent)
      ? 'Windows'
      : /Android/i.test(userAgent)
        ? 'Android'
        : /iPhone|iPad|iPod/i.test(userAgent)
          ? 'iOS'
          : /Mac OS/i.test(userAgent)
            ? 'macOS'
            : /CrOS/i.test(userAgent)
              ? 'ChromeOS'
              : /Linux/i.test(userAgent)
                ? 'Linux'
                : 'Unknown';

    return [
      {
        label: 'Browser',
        value: browser?.match ? `${browser.name} ${browser.match[1]}` : 'Unknown browser',
        description: 'Name and version',
      },
      {
        label: 'Operating system',
        value: operatingSystem,
        description: 'Detected platform',
      },
      {
        label: 'Screen resolution',
        value:
          typeof screen === 'undefined'
            ? 'Unavailable'
            : `${screen.width} × ${screen.height} px`,
        description: 'Display dimensions',
      },
      {
        label: 'Browser window',
        value:
          typeof window === 'undefined'
            ? 'Unavailable'
            : `${window.innerWidth} × ${window.innerHeight} px`,
        description: 'Current viewport size',
      },
      {
        label: 'Language',
        value: typeof navigator === 'undefined' ? 'Unavailable' : navigator.language,
        description: 'Preferred browser language',
      },
      {
        label: 'CPU threads',
        value:
          typeof navigator === 'undefined' || !navigator.hardwareConcurrency
            ? 'Unavailable'
            : `${navigator.hardwareConcurrency} cores`,
        description: 'Logical processor count',
      },
    ];
  }
}
