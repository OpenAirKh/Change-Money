function chistayaFunc(a, b) {
  return a * b;
}
function chistayaFunc1(a, b) {
  if (a || b === Number) {
    return a * b;
  }
  if (a || b === String) {
    return "error";
  } else {
    return "напишите сумму";
  }
}
