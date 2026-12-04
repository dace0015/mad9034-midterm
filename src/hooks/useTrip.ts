import { useApp } from '@/context/AppContext';
import { CareTypeId, priceFor, Sitter, stayFor } from '@/data/mock';
import { datesInfo, distanceTo, getArea, homeArea } from '@/data/trip';

/**
 * Everything a screen needs about the current search: dates, area, distances and prices.
 * Reads the care type, dates and area Erin picked in Care search.
 */
export function useTrip() {
  const { dates, datesChosen, areaId, careType } = useApp();
  const info = datesInfo(dates);
  const area = getArea(areaId);
  return {
    dates,
    /** False until Erin has picked (or accepted) her dates; show nightly rates instead of totals. */
    datesChosen,
    info,
    area,
    isHome: areaId === homeArea,
    /** "2 nights" or "3 days", depending on the care type. */
    length: careType === 'day' ? info.daysLabel : info.nightsLabel,
    distance: (s: Sitter) => distanceTo(areaId, s.id),
    price: (s: Sitter, care: CareTypeId = careType) => priceFor(s, care, dates),
    stay: (s: Sitter, care: CareTypeId = careType) => stayFor(care, s, dates, areaId),
  };
}
