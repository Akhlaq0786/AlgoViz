import { toast } from "@/components/ui/use-toast";

// True when the text contains digits only (an empty string counts as fine).
export const isDigitsOnly = (value: string): boolean => /^\d*$/.test(value);

// Pop-up message shown when someone types a letter or symbol.
export const showNumbersOnlyMessage = () =>
  toast({
    variant: "destructive",
    title: "Only numbers are allowed",
    description:
      "Letters and symbols can't be typed here. Please enter digits (0 to 9) only.",
    duration: 2000,
  });