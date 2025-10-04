import { ChainId, getChainConfig } from 'src/config';

export const getOmittedAddress = (address: string) => {
  const length = address.length;
  if (length <= 10) {
    return address;
  } else {
    const firstPart = address.substring(0, 5);
    const lastPart = address.substring(length - 5);
    const middlePart = '...';
    const formattedString = `${firstPart}${middlePart}${lastPart}`;
    return formattedString;
  }
};

export const findDiffBetweenDates = (start: Date, end: Date): string => {
  const DAY = 1000 * 60 * 60 * 24;
  const HOUR = 1000 * 60 * 60;
  const MINUTE = 1000 * 60;

  const diff = end.getTime() - start.getTime();
  const days = Math.floor(diff / DAY);
  const hours = Math.floor((diff - days * DAY) / HOUR);
  const minutes = Math.floor((diff - days * DAY - hours * HOUR) / MINUTE);

  if (days === 0) {
    if (hours === 0) return `${minutes}m ago`;
    if (minutes > 0) return `${hours}h ${minutes}m ago`;
    return `${hours}h ago`;
  }
  if (hours > 0) return `${days}d ${hours}h ago`;
  return `${days}d ago`;
};

export function formatNativeAmount(amount: number, chainId: number): string {
  const chainConfig = getChainConfig(chainId);
  const decimal = chainConfig.decimal;
  if (amount < Math.pow(10, -decimal)) {
    return '0';
  }
  return (amount / Math.pow(10, decimal)).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  });
}