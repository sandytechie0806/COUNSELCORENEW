/**
 * CounselCore Single Settlement Engine
 * SINGLE SETTLEMENT RULE:
 * platformFee = Math.round(gross * 0.03) (3% platform fee)
 * netPayout = gross - platformFee
 */

export interface SettlementCalculation {
  gross: number;
  platformFee: number;
  netPayout: number;
  feePercentage: number;
  formattedGross: string;
  formattedFee: string;
  formattedNet: string;
}

export function calcSettlement(gross: number): SettlementCalculation {
  const safeGross = Math.max(0, Math.round(gross));
  const platformFee = Math.round(safeGross * 0.03);
  const netPayout = safeGross - platformFee;

  return {
    gross: safeGross,
    platformFee,
    netPayout,
    feePercentage: 3,
    formattedGross: `₹${safeGross.toLocaleString("en-IN")}`,
    formattedFee: `₹${platformFee.toLocaleString("en-IN")}`,
    formattedNet: `₹${netPayout.toLocaleString("en-IN")}`,
  };
}
