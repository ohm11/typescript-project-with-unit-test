/**
 * merge - รวม 3 arrays แล้วคืนค่าเรียงจากน้อยไปมาก
 *
 * collection_1 : เรียง ascending  (น้อย → มาก)
 * collection_2 : เรียง descending (มาก → น้อย)
 * collection_3 : เรียง ascending  (น้อย → มาก)
 *
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let i = 0;                         // pointer collection_1 อ่านซ้าย→ขวา
  let j = collection_2.length - 1;   // pointer collection_2 อ่านขวา←ซ้าย (เพราะ descending)
  let k = 0;                         // pointer collection_3 อ่านซ้าย→ขวา

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    // ถ้า pointer หมดแล้ว ให้ใช้ Infinity เพื่อไม่ให้ถูกเลือก
    const val1 = i < collection_1.length ? collection_1[i] : Infinity;
    const val2 = j >= 0                  ? collection_2[j] : Infinity;
    const val3 = k < collection_3.length ? collection_3[k] : Infinity;

    // เลือก value ที่น้อยที่สุดใน 3 ตัว
    if (val1 <= val2 && val1 <= val3) {
      result.push(val1);
      i++;
    } else if (val2 <= val1 && val2 <= val3) {
      result.push(val2);
      j--;
    } else {
      result.push(val3);
      k++;
    }
  }

  return result;
}