"use client";

import { useState } from "react";
import ExchangeStep from "./ExchangeStep";
import RecipientStep from "./RecipientStep";
import { type Step } from "@/lib/types";

export default function WidgetContainer() {
    const [currentStep, setCurrentStep] = useState<Step>("EXCHANGE");

    const [transferData, setTransferData] = useState({
        amount: "1.00",
        fromToken: "ETH",
        toToken: "NGN",
    });

    const goNext = () => {
        if (currentStep === "EXCHANGE") setCurrentStep("RECIPIENT_BANK");
    };

    const goBack = () => {
        if (currentStep === "RECIPIENT_BANK") setCurrentStep("EXCHANGE");
    };

    return (
        <div className="w-full max-w-[500px] p-1">
            {currentStep === "EXCHANGE" && (
                <ExchangeStep
                    onNext={goNext}
                    data={transferData}
                    updateData={setTransferData}
                />
            )}
            {currentStep === "RECIPIENT_BANK" && (
                <RecipientStep
                    onBack={goBack}
                    onNext={() => console.log("Flow Complete!")}
                />
            )}
        </div>
    );
}
