import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const origin = searchParams.get('origin') ?? '';
  const destination = searchParams.get('destination') ?? '';
  const equipment = searchParams.get('equipment') ?? '';

  const loads = [
    {
      id: 1,
      tag: 'Best Match',
      lane: 'Denver, CO → Phoenix, AZ',
      rate: '$2,850',
      equipment: 'Reefer',
      pickup: 'Today · 3:00 PM',
      score: '94% match',
    },
    {
      id: 2,
      tag: 'High Urgency',
      lane: 'Dallas, TX → Chicago, IL',
      rate: '$3,200',
      equipment: 'Dry Van',
      pickup: 'Tomorrow · 8:00 AM',
      score: '88% match',
    },
  ].filter(
    (load) =>
      (!origin || load.lane.toLowerCase().includes(origin.toLowerCase())) &&
      (!destination || load.lane.toLowerCase().includes(destination.toLowerCase())) &&
      (!equipment || load.equipment.toLowerCase().includes(equipment.toLowerCase()))
  );

  return NextResponse.json({ loads });
}
