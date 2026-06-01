# Supabase Integration Guide

This document explains how to connect a companion mobile app to the project's Supabase-backed data layer.

## 1. Connection configuration

Use environment variables or platform secrets for credentials. Do not hardcode project keys into source code or public documentation.

Recommended variables:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

Local reference files may exist during development, but they should stay out of GitHub unless they have been sanitized.

## 2. Database schema

The hardware and companion app currently rely on these core tables:

### `player_profile`

Maintains player account-level state, such as remaining empty drift bottle counts.

- `user_id` (VARCHAR, PRIMARY KEY): device or player identifier
- `empty_bottles` (INT): count of writable note papers
- `updated_at` (TIMESTAMPTZ)

### `fish_inventory`

Stores the player's fish inventory as absolute counts.

- `user_id` (VARCHAR)
- `fish_index` (INT): index into the fish database
- `quantity` (INT): owned quantity
- `discovered` (BOOLEAN): discovery flag for encyclopedia completion
- Constraint: `UNIQUE(user_id, fish_index)`

### `coin_ledger`

Append-only transaction ledger.

- `user_id` (VARCHAR)
- `amount` (INT): positive for rewards, negative for costs
- `reason` (VARCHAR): human-readable transaction reason
- `created_at` (TIMESTAMPTZ)

Do not overwrite balances directly. Compute balance from the sum of ledger entries.

### `drift_bottles`

Global pool of active drift bottles.

- `id` (UUID, PRIMARY KEY)
- `content` (TEXT)
- `status` (VARCHAR): `active` or `caught`

### `player_notes`

Historical notebook of messages read by the player.

- `user_id` (VARCHAR)
- `bottle_id` (UUID): references `drift_bottles.id`
- `content` (TEXT)
- `caught_at` (TIMESTAMPTZ)

## 3. Mobile code integration reference

### Flutter example

```dart
import 'package:supabase_flutter/supabase_flutter.dart';

void main() async {
  await Supabase.initialize(
    url: const String.fromEnvironment('SUPABASE_URL'),
    anonKey: const String.fromEnvironment('SUPABASE_ANON_KEY'),
  );
  runApp(const MyApp());
}

Future<int> fetchPlayerBalance(String userId) async {
  final response = await Supabase.instance.client
      .from('coin_ledger')
      .select('amount')
      .eq('user_id', userId);

  var total = 0;
  for (final row in response) {
    total += row['amount'] as int;
  }
  return total;
}

Future<void> purchaseBait(String userId, String baitName, int cost) async {
  await Supabase.instance.client.from('coin_ledger').insert({
    'user_id': userId,
    'amount': -cost,
    'reason': 'Purchased $baitName via App',
  });
}
```

### React Native example

```typescript
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function getPlayerInventory(userId: string) {
  const { data, error } = await supabase
    .from("fish_inventory")
    .select("fish_index, quantity, discovered")
    .eq("user_id", userId);

  if (error) throw error;
  return data;
}
```

## 4. Implementation guidelines

1. Row Level Security is expected. All app-side queries should conform to your active policies.
2. Treat `coin_ledger` as append-only. Do not patch balances in place.
3. Keep device and player identifiers aligned across the hardware, web app, and mobile app.
4. Run the production schema from [supabase-production-schema.sql](../../scripts/supabase-production-schema.sql) before integrating against a fresh project.
