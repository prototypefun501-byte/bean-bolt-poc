# Expected outputs

## Example (not a sample message)

**Customer:** Corner Café

**Received:** Sunday 2026-12-06 08:30

**Message:** "3 kg Guatemala for Monday"

**Expected order:**

```json
{
  "customer": "Corner Café",
  "delivery_date": "2026-12-07",
  "items": [
    { "sku": "GUA-ANT-1K", "quantity": 3 }
  ],
  "needs_clarification": false,
  "questions": [],
  "notes": ""
}
```

**Why this is correct:** 3 kg \= three 1 kg bags, which meets the 3-bag minimum. Received before 14:00, so Monday, the next delivery day, is allowed.

## Case 1: clean

**Sample ID:** S6. Green Desk, received 16:30: "the usual, as early as you can"

**Expected order:**

```json
{
  "customer": "Green Desk",
  "delivery_date": "2026-12-08",
  "items": [
    { "sku": "COL-HUI-1K", "quantity": 3 }
  ],
  "needs_clarification": false,
  "questions": [],
  "notes": ""
}
```

**Why this is correct:**

* **The usual (rule 6):** "the usual" is Green Desk's standing order, 3 × COL-HUI-1K. That meets the 3-bag minimum.  
* **Delivery date (rule 5):** the order came in at 16:30, after the 14:00 cutoff. So it can't go out on the next delivery day (Monday); the earliest day is the one after that, Tuesday 2026-12-08.  
* **No question needed:** the customer asked for the earliest possible day, so there's nothing to confirm.

## Case 2: ambiguous

**Sample ID:** S1. Café Lior, received 09:12: "Hi Dana, for Tuesday please: 6 kg house espresso and 2 kg Colombia. Thanks\!"

**Expected order:**

```json
{
  "customer": "Café Lior",
  "delivery_date": "2026-12-08",
  "items": [
    { "sku": "HOUSE-ESP-1K", "quantity": 6 }
  ],
  "needs_clarification": true,
  "questions": [
    "Did you mean Colombia Huila or Decaf Colombia?"
  ],
  "notes": "Assumed 6 × 1 kg bags for House Espresso blend (lowest total price). Requested: 2 kg Colombia. Add it once the customer answers."
}
```

**Question to the customer:**

1. "Did you mean Colombia Huila or Decaf Colombia?"

**Why this is correct:**

* **House Espresso (rules 9 and 15):** it comes in 1 kg and 250 g bags, and the message gives a weight with no bag size. 6 × 1 kg costs 570 ILS and 24 × 250 g costs 672 ILS, so the tool uses 6 × HOUSE-ESP-1K and records the assumption in `notes`. The order is well over the 3-bag minimum, so rule 15d doesn't apply.  
* **Colombia (rule 10):** "Colombia" matches two products. Both come only in 1 kg bags, so once the customer picks one, "2 kg" means 2 bags.  
* **Delivery date:** Tuesday is a delivery day, and an order received Sunday before 14:00 can go out as early as Monday. So Tuesday is allowed and needs no question.  
* **Items:** `items` holds only the line that matches a SKU (rule 1). The Colombia amount is kept in `notes` for Dana until the customer answers.

## Case 3: out of catalog

**Sample ID:** S3. Nook Bakery, received 11:40: "Can we get 4 bags of the Kenyan you had last month \+ 3 espresso"

**Expected order:**

```json
{
  "customer": "Nook Bakery",
  "delivery_date": "2026-12-07",
  "items": [],
  "needs_clarification": true,
  "questions": [
    "We don't carry Kenyan. Would you like a different product from our catalog instead, or should we leave it out?",
    "Which bag size would you like for House Espresso blend: 1 kg or 250 g?",
    "The earliest we can deliver is Monday, 2026-12-07. Does that work for you?"
  ],
  "notes": "Customer says they had a Kenyan coffee last month. It isn't in the current catalog. Requested: 4 bags Kenyan and 3 bags House Espresso blend."
}
```

**Question to the customer:**

1. "We don't carry Kenyan. Would you like a different product from our catalog instead, or should we leave it out?"  
2. "Which bag size would you like for House Espresso blend: 1 kg or 250 g?"  
3. "The earliest we can deliver is Monday, 2026-12-07. Does that work for you?"

**Why this is correct:**

* **Kenyan (rule 8):** Kenyan isn't in the catalog, so the tool asks and doesn't substitute another coffee.  
* **Espresso (rules 7 and 15f):** "espresso" points to House Espresso blend, which comes in two sizes. The amount is a number of bags, not a weight, so the lowest-price default in rule 15 doesn't apply and the tool asks which size.  
* **No date (rule 11):** the message gives no delivery date. Received Sunday before 14:00, the earliest day is Monday, so the tool sets that date and asks the customer to confirm it.  
* **Minimum:** if the Kenyan is left out, the 3 espresso bags still meet the 3-bag minimum on their own.  
* **Notes:** the customer's mention of buying Kenyan last month goes in `notes` for Dana as the customer said it. The tool can't confirm it from the data.

&nbsp;