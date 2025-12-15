export type Step = "EXCHANGE" | "RECIPIENT_BANK" | "RECIPIENT_CONTACT";

export interface ExchangeData {
    amount: string;
    fromToken: string;
    toToken: string;
}
