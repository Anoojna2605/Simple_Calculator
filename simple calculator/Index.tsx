import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const handleNumber = (num: string) => {
    if (shouldResetDisplay) {
      setDisplay(num);
      setShouldResetDisplay(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (shouldResetDisplay) {
      setDisplay("0.");
      setShouldResetDisplay(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperation = (op: string) => {
    const currentValue = parseFloat(display);
    
    if (previousValue !== null && operation && !shouldResetDisplay) {
      calculate();
    } else {
      setPreviousValue(currentValue);
    }
    
    setOperation(op);
    setShouldResetDisplay(true);
  };

  const calculate = () => {
    if (previousValue === null || operation === null) return;
    
    const currentValue = parseFloat(display);
    let result: number;

    switch (operation) {
      case "+":
        result = previousValue + currentValue;
        break;
      case "-":
        result = previousValue - currentValue;
        break;
      case "×":
        result = previousValue * currentValue;
        break;
      case "÷":
        result = previousValue / currentValue;
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setPreviousValue(null);
    setOperation(null);
    setShouldResetDisplay(true);
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setShouldResetDisplay(false);
  };

  const backspace = () => {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key >= "0" && e.key <= "9") handleNumber(e.key);
      if (e.key === ".") handleDecimal();
      if (e.key === "+" || e.key === "-") handleOperation(e.key);
      if (e.key === "*") handleOperation("×");
      if (e.key === "/") {
        e.preventDefault();
        handleOperation("÷");
      }
      if (e.key === "Enter" || e.key === "=") calculate();
      if (e.key === "Escape") clear();
      if (e.key === "Backspace") backspace();
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [display, previousValue, operation, shouldResetDisplay]);

  const ButtonCalc = ({ children, onClick, variant = "default", className = "" }: any) => (
    <Button
      onClick={onClick}
      variant={variant}
      className={`h-16 text-xl font-semibold transition-all hover:scale-105 active:scale-95 shadow-[5px_5px_10px_hsl(var(--calc-shadow)),-5px_-5px_10px_hsl(var(--background))] ${className}`}
    >
      {children}
    </Button>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-card p-6 shadow-2xl">
        <div className="mb-6 rounded-2xl bg-[hsl(var(--calc-display))] p-6 shadow-inner">
          <div className="text-right text-sm text-muted-foreground h-6">
            {previousValue !== null && `${previousValue} ${operation || ""}`}
          </div>
          <div className="text-right text-4xl font-bold text-foreground break-all">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <ButtonCalc onClick={clear} variant="secondary" className="col-span-2">
            AC
          </ButtonCalc>
          <ButtonCalc onClick={backspace} variant="secondary">
            ⌫
          </ButtonCalc>
          <ButtonCalc onClick={() => handleOperation("÷")} className="bg-[hsl(var(--calc-operator))] hover:bg-[hsl(var(--calc-operator))]/90 text-white">
            ÷
          </ButtonCalc>

          <ButtonCalc onClick={() => handleNumber("7")}>7</ButtonCalc>
          <ButtonCalc onClick={() => handleNumber("8")}>8</ButtonCalc>
          <ButtonCalc onClick={() => handleNumber("9")}>9</ButtonCalc>
          <ButtonCalc onClick={() => handleOperation("×")} className="bg-[hsl(var(--calc-operator))] hover:bg-[hsl(var(--calc-operator))]/90 text-white">
            ×
          </ButtonCalc>

          <ButtonCalc onClick={() => handleNumber("4")}>4</ButtonCalc>
          <ButtonCalc onClick={() => handleNumber("5")}>5</ButtonCalc>
          <ButtonCalc onClick={() => handleNumber("6")}>6</ButtonCalc>
          <ButtonCalc onClick={() => handleOperation("-")} className="bg-[hsl(var(--calc-operator))] hover:bg-[hsl(var(--calc-operator))]/90 text-white">
            -
          </ButtonCalc>

          <ButtonCalc onClick={() => handleNumber("1")}>1</ButtonCalc>
          <ButtonCalc onClick={() => handleNumber("2")}>2</ButtonCalc>
          <ButtonCalc onClick={() => handleNumber("3")}>3</ButtonCalc>
          <ButtonCalc onClick={() => handleOperation("+")} className="bg-[hsl(var(--calc-operator))] hover:bg-[hsl(var(--calc-operator))]/90 text-white">
            +
          </ButtonCalc>

          <ButtonCalc onClick={() => handleNumber("0")} className="col-span-2">
            0
          </ButtonCalc>
          <ButtonCalc onClick={handleDecimal}>.</ButtonCalc>
          <ButtonCalc onClick={calculate} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            =
          </ButtonCalc>
        </div>
      </div>
    </div>
  );
};

export default Index;
