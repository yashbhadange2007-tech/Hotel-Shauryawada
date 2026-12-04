# Product: Hotel Shauryawada website

## What it is

A one-page site for Hotel Shauryawada, a Maharashtrian mutton and chicken restaurant on the Katraj Bypass at
Handewadi, Pune (in Maharashtra a "hotel" is a restaurant). Known for whole mutton raan and village-style
(Gavakadchi) thalis.

## Who it is for

People in and around Pune deciding where to take family or friends for a non-veg meal, usually on a phone,
often in the car. They want three things fast: what the food looks like, what it costs, how to get there.

## The one job

Make them hungry, then get them to the door. The main action is **Get directions**. The second is **See the
menu**. There is no online booking or ordering yet.

## Mode

Persuade. The scroll tour is the pitch; the menu and visit blocks are the close.

## Voice

The person at the counter who knows the menu. Short sentences. Marathi words first, explained once in plain
English. No adjectives a menu would not use, no claims the hotel has not made.

## What is still unconfirmed

Every fact came from public listings, not from the hotel. See the `confirm: true` flags in `content/site.ts`:
prices, hours, the outlet list, and the claim that the kitchen cooks on a chul. There is no phone number on
the site because none has been verified.

## What must be replaced before going public

All eleven photographs and the tour footage are licensed stand-ins from Wikimedia Commons (`content/credits.json`).
They show the right kind of food, not this kitchen's food. See `media/README.md`.
