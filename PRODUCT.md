# Product: Hotel Shauryawada website

## What it is

A one-page site for Hotel Shauryawada, a Marathi restaurant built like a stone wada on the Katraj Bypass at
Handewadi, Pune (in Maharashtra a "hotel" is a restaurant). Its signboard reads "बेत गावाकडचा", a feast the
village way. In its Google reviews guests name chicken raan most often, then the mutton thali.

## Who it is for

People in and around Pune deciding where to take family or friends for a non-veg meal, usually on a phone,
often in the car. They want three things fast: what the food looks like, what it costs, how to get there.

## The one job

Make them hungry, then get them to the door. The main action is **Get directions**. The second is **Call**.
There is no online booking or ordering on the site.

## Mode

Persuade. The scroll tour is the pitch; the menu and visit blocks are the close.

## Voice

The person at the counter who knows the menu. Short sentences. Marathi words first, explained once in plain
English. No adjectives a menu would not use, no claims the hotel has not made.

## What is still unconfirmed

Name, address, phone, hours and review counts were read from the hotel's own Google Maps listing in December
2026. Prices, the cost for two and the list of other outlets came from third-party listings; each is flagged
`confirm: true` in `content/site.ts` and needs the owner's word.

## What must be replaced before going public

All twelve photographs are of the real hotel, from its Google Maps listing. One was uploaded by the hotel; eleven
were posted by guests and are theirs (`content/credits.json`). Get each guest's permission or replace the
picture with the hotel's own. See `media/README.md`.
