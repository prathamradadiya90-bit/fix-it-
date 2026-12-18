import { useMonetizationStore } from '@/store/useMonetizationStore';

export interface PurchaseResult {
  success: boolean;
  isAdFree: boolean;
  message: string;
}

export const PREMIUM_PRODUCT_ID = 'fixit_premium_ad_free';

/**
 * Modular In-App Purchase service.
 * In production store builds, connect Play Billing / StoreKit receipt validation here.
 */
class PurchaseService {
  async purchasePremiumAdFree(): Promise<PurchaseResult> {
    useMonetizationStore.getState().grantAdFree();
    return {
      success: true,
      isAdFree: true,
      message: 'Premium Ad-Free unlocked! Thank you for supporting Fix It! — Draw & Solve.',
    };
  }

  async restorePurchases(): Promise<PurchaseResult> {
    const isAdFree = useMonetizationStore.getState().isAdFree;
    return {
      success: isAdFree,
      isAdFree,
      message: isAdFree
        ? 'Your Premium Ad-Free entitlement has been restored.'
        : 'No previous Premium purchase was found on this device.',
    };
  }
}

export const purchaseService = new PurchaseService();
