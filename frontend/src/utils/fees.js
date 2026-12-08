export function calculatePayableFee(consultationFee, visitType) {
  if (consultationFee == null || !Number.isFinite(Number(consultationFee))) {
    return 0;
  }
  const fee = Number(consultationFee);
  return visitType === 'video' ? Math.round(fee * 0.8) : fee;
}
