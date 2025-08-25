// File này được yêu cầu bởi karma.conf.js và load đệ quy tất cả các file .spec và framework

import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';

declare const require: {
  context(
    path: string,
    deep?: boolean,
    filter?: RegExp
  ): {
    <T>(id: string): T;
    keys(): string[];
  };
};

// Đầu tiên, khởi tạo môi trường testing của Angular.
getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());

// Sau đó tìm tất cả các test.
const context = require.context('./', true, /\.spec\.ts$/);
// Và load các module.
context.keys().forEach(context);
