/// <reference types="node" />

import * as fs from 'fs';
import * as path from 'path';

export interface BaseTestData {
  testId: number;
  execute?: string;
}

export class JsonDataReader {

  private static jsonPath = path.join(
    process.cwd(),
    'Test_Data',
    'Dynamic_TestData.json'
  );

  private static cachedData: BaseTestData[] | null = null;

  // =========================
  // LOAD JSON
  // =========================
  private static loadData(): BaseTestData[] {
    if (this.cachedData) return this.cachedData;

    if (!fs.existsSync(this.jsonPath)) {
      throw new Error(`JSON file not found: ${this.jsonPath}`);
    }

    const raw = fs.readFileSync(this.jsonPath, 'utf-8');
    this.cachedData = JSON.parse(raw);

    return this.cachedData!;
  }

  // =========================
  // GENERIC METHOD (KEY FIX)
  // =========================
  static getByTestId<T>(testId: number): T | undefined {
    return this.loadData().find(item => item.testId === testId) as T;
  }

  static getAll<T>(): T[] {
    return this.loadData() as T[];
  }

  static getActive<T>(): T[] {
    return this.loadData().filter(
      item => (item.execute ?? '').toLowerCase() === 'yes'
    ) as T[];
  }

  static getByTestIds<T>(testIds: number[]): T[] {
    return this.loadData().filter(item =>
      testIds.includes(item.testId)
    ) as T[];
  }

  static getRowCount(): number {
    return this.loadData().length;
  }

  static clearCache(): void {
    this.cachedData = null;
  }
}