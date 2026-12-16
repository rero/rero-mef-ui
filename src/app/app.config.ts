// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay, withNoHttpTransferCache } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideTranslateLoader, provideTranslateService, TranslateService } from '@ngx-translate/core';
import { definePreset } from '@openng/optimus-ui-themes';
import { provideOptimus } from '@openng/optimus-ui/config';
import {
  CoreConfigService,
  CoreTranslateLoader,
  NgCoreTranslateService,
  optimusUIConfig,
  provideCore,
  RecordHandleErrorService,
  withPageTitle,
} from '@rero/ng-core';

import { AppConfigService } from './app-config.service';
import { routes } from './app.routes';
import { apiTransferCacheInterceptor } from './interceptors/api-transfer-cache.interceptor';
import { apiUnavailableInterceptor } from './interceptors/api-unavailable.interceptor';
import { dateRangeAggregationInterceptor } from './interceptors/date-range-aggregation.interceptor';
import { noCacheInterceptor } from './interceptors/no-cache.interceptor';
import { responseStatusInterceptor } from './interceptors/response-status.interceptor';
import { strictEncodingInterceptor } from './interceptors/strict-encoding.interceptor';
import { AppRecordHandleErrorService } from './record-handle-error.service';

/**
 * `warn` tags (RERO source) in indigo instead of orange: a third blue, next to the primary blue
 * (IdRef source, no severity) and the sky blue of `info` (GND source).
 */
const preset = definePreset(optimusUIConfig.theme?.preset ?? {}, {
  components: {
    tag: {
      colorScheme: {
        light: { warn: { background: '{indigo.100}', color: '{indigo.700}' } },
        dark: { warn: { background: 'color-mix(in srgb, {indigo.500}, transparent 84%)', color: '{indigo.300}' } },
      },
    },
  },
});

/**
 * Dark mode: enabled when the `app-dark` class is set on the `<html>` element. ng-core disables it
 * (`darkModeSelector: false`); the same selector is used by the Tailwind `dark:` variant
 * (`@custom-variant dark` in `styles.css`).
 */
const optimusUIDarkModeConfig = {
  ...optimusUIConfig,
  theme: {
    ...optimusUIConfig.theme,
    preset,
    options: { ...optimusUIConfig.theme?.options, darkModeSelector: '.app-dark' },
  },
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideCore(withPageTitle()),
    { provide: CoreConfigService, useExisting: AppConfigService },
    { provide: RecordHandleErrorService, useExisting: AppRecordHandleErrorService },
    provideTranslateService({ loader: provideTranslateLoader(CoreTranslateLoader) }),
    { provide: TranslateService, useExisting: NgCoreTranslateService },
    provideAppInitializer(() => inject(NgCoreTranslateService).use(inject(CoreConfigService).defaultLanguage)),
    // Fetch backend (default): required by `noCacheInterceptor` (`cache` option of the requests)
    provideHttpClient(
      withInterceptors([
        apiTransferCacheInterceptor,
        apiUnavailableInterceptor,
        dateRangeAggregationInterceptor,
        noCacheInterceptor,
        responseStatusInterceptor,
        strictEncodingInterceptor,
      ]),
    ),
    provideOptimus(optimusUIDarkModeConfig),
    provideBrowserGlobalErrorListeners(),
    // `withComponentInputBinding()`: route data bound to the inputs (e.g. `status` of the error page);
    // `anchorScrolling`: scrolls to the fragment (e.g. /linking#places, "On this page" links);
    // `scrollPositionRestoration`: top of the page on navigation, previous position on back.
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    // HTTP transfer cache of Angular replaced by `apiTransferCacheInterceptor`
    provideClientHydration(withEventReplay(), withNoHttpTransferCache()),
  ],
};
