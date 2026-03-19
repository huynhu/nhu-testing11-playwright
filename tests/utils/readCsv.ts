import path from "node:path";
import fs from "node:fs";

export type CsvRow = Record<string, string>;

export const readCsv = (relativeFilePath: string): CsvRow[] => {
  //  relativeFilePath: /data/login_data.csv
  // B1
  // convert relativeFilePath -> absoluteFilePath
  // __dirname: là path folder hiện tại chứa file readCsv.ts
  // /Users/nhunguyen/Documents/Testing11/Playwright/tests/utils/readCsv.ts
  const absoluteFilePath = path.resolve(__dirname, "..", relativeFilePath);

  // B2: dựa vào path absolutePath -> đọc file
  const raw = fs.readFileSync(absoluteFilePath, "utf-8");
  // Xu ly ki tu dac biet
  const lines = raw
    .split(/\r?\n/)
    .map((l: any) => l.trim())
    .filter(Boolean);

  // Bỏ header không đọc, đọc từ line 2 trở đi
  const dataLines = lines.slice(1);
  const rows: CsvRow[] = [];

  for (const line of dataLines) {
    // tach thanh cap key-value
    // cat ki tu khoang trang :map((c) => c.trim())
    const cell = line.split(",").map((c) => c.trim());

    //  tao data dang CsvRow
    const row: CsvRow = {
      username: cell[0],
      password: cell[1],
      expectedResult: cell[2],
    };
    console.log(`Data: ${row}`);
    // add row vào mảng rows => push: add item mới vào cuối mảng
    rows.push(row);
  }
  return rows;
};
