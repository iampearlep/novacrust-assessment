"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ExchangeData } from "@/lib/types";
import { CurrencySelector, CurrencyOption } from "./CurrencySelector";
import { useState } from "react";

const CRYPTO_OPTIONS: CurrencyOption[] = [
    { value: "ETH", label: "ETH", icon: "/assets/eth.svg" },
    { value: "USDT-CELO", label: "USDT - CELO", icon: "/assets/celo.svg" },
    { value: "USDT-TON", label: "USDT - TON", icon: "/assets/ton.svg" },
    { value: "USDT-BNB", label: "USDT - BNB", icon: "/assets/bnb.svg" },
];

const RECEIVE_OPTIONS: CurrencyOption[] = [
    { value: "NGN", label: "NGN", icon: "/assets/ngn.svg" },
    { value: "CELO", label: "CELO", icon: "/assets/celo.svg" },
    { value: "TON", label: "TON", icon: "/assets/ton.svg" },
    { value: "BNB", label: "BNB", icon: "/assets/bnb.svg" },
];

const WALLET_OPTIONS: CurrencyOption[] = [
    { value: "metamask", label: "Metamask", icon: "/assets/metamask.svg" },
    { value: "rainbow", label: "Rainbow", icon: "/assets/rainbow.svg" },
    { value: "walletconnect", label: "WalletConnect", icon: "/assets/wallet-connect.svg" },
    { value: "other", label: "Other Crypto Wallets (Binance, Bybit etc)", icon: "/assets/Wallet.svg" },
];

const BANK_OPTIONS: CurrencyOption[] = [
    { value: "bank", label: "My Bank Account", icon: "/assets/Wallet.svg" },
];

interface ExchangeStepProps {
    onNext: () => void;
    data: ExchangeData;
    updateData: (data: ExchangeData) => void;
}

export default function ExchangeStep({ onNext, data, updateData }: ExchangeStepProps) {
    const [payFrom, setPayFrom] = useState("");
    const [payTo, setPayTo] = useState("");

    const handlePayCurrencyChange = (val: string) => {
        let newReceive = data.toToken;
        if (val.includes("-")) {
            newReceive = val.split("-")[1].trim();
        }
        updateData({ ...data, fromToken: val, toToken: newReceive });
    };

    return (
        <Card className="border-none shadow-2xl rounded-[32px] overflow-hidden bg-white p-2">
            <div className="bg-[#F2F2F2] p-1 flex justify-between m-2 sm:m-4 rounded-full relative">
                <div className="flex-1 px-2 sm:px-4 py-2.5 rounded-full bg-[#013941] text-white text-[10px] sm:text-xs font-semibold text-center cursor-pointer shadow-sm transition-all whitespace-nowrap">
                    Crypto to cash
                </div>
                <div className="flex-1 px-2 sm:px-4 py-2.5 rounded-full text-[#828282] text-[10px] sm:text-xs font-medium text-center cursor-pointer hover:text-[#000E10] transition-all whitespace-nowrap">
                    Cash to crypto
                </div>
                <div className="flex-1 px-2 sm:px-4 py-2.5 rounded-full text-[#828282] text-[10px] sm:text-xs font-medium text-center cursor-pointer hover:text-[#000E10] transition-all whitespace-nowrap">
                    Crypto to fiat loan
                </div>
            </div>

            <CardContent className="space-y-4 pt-2">

                <div className="border border-[#E0E0E0] rounded-[24px] p-4 bg-white hover:border-[#013941]/50 transition-colors group focus-within:border-[#013941]/50 focus-within:shadow-[0_0_0_1px_rgba(1,57,65,0.1)]">
                    <div className="flex justify-between items-start mb-1">
                        <Label className="text-sm text-[#828282] font-medium">You pay</Label>
                    </div>
                    <div className="flex items-center justify-between">
                        <Input
                            className="h-auto p-0 border-none shadow-none focus-visible:ring-0 text-2xl sm:text-3xl font-bold bg-transparent w-full placeholder:text-[#828282]/30 text-[#000E10]"
                            value={data.amount}
                            placeholder="0.00"
                            onChange={(e) => updateData({ ...data, amount: e.target.value })}
                        />

                        <CurrencySelector
                            type="pill"
                            value={data.fromToken}
                            onChange={handlePayCurrencyChange}
                            options={CRYPTO_OPTIONS}
                        />
                    </div>
                </div>

                <div className="border border-[#E0E0E0] rounded-[24px] p-4 bg-white hover:border-[#013941]/50 transition-colors group focus-within:border-[#013941]/50 focus-within:shadow-[0_0_0_1px_rgba(1,57,65,0.1)]">
                    <div className="flex justify-between items-start mb-1">
                        <Label className="text-sm text-[#828282] font-medium">You receive</Label>
                    </div>
                    <div className="flex items-center justify-between">
                        <Input
                            className="h-auto p-0 border-none shadow-none focus-visible:ring-0 text-2xl sm:text-3xl font-bold bg-transparent w-full text-[#013941]"
                            value={(parseFloat(data.amount || "0") * 2800).toLocaleString()}
                            readOnly
                        />

                        <CurrencySelector
                            type="pill"
                            value={data.toToken}
                            onChange={(val) => updateData({ ...data, toToken: val })}
                            options={RECEIVE_OPTIONS}
                        />
                    </div>
                </div>

                <div className="space-y-4 pt-2">

                    <div className="space-y-1.5">
                        <Label className="text-[13px] font-bold text-[#013941] pl-1">Pay from</Label>
                        <CurrencySelector
                            type="full"
                            value={payFrom}
                            onChange={setPayFrom}
                            options={WALLET_OPTIONS}
                            placeholder="Select an option"
                            showSearch={false}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label className="text-[13px] font-bold text-[#013941] pl-1">Pay to</Label>
                        <CurrencySelector
                            type="full"
                            value={payTo}
                            onChange={setPayTo}
                            options={BANK_OPTIONS}
                            placeholder="Select an option"
                            showSearch={false}
                        />
                    </div>
                </div>

            </CardContent>

            <CardFooter className="pt-4 pb-6 px-6">
                <Button
                    className="w-full h-14 text-[16px] font-semibold rounded-[20px] bg-[#013941] hover:bg-[#002d27] shadow-lg shadow-[#013941]/10 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    onClick={onNext}
                >
                    Convert now
                </Button>
            </CardFooter>
        </Card>
    );
}
