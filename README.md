# @iam-ch-shared/use-async-state

A small React hook that accepts either a value or a promise and exposes the
resolved value as component state.

## Install

```sh
npm install @iam-ch-shared/use-async-state
```

## Usage

```tsx
import { useMemo } from "react";
import { useAsyncState } from "@iam-ch-shared/use-async-state";

function UserName() {
  const userPromise = useMemo(
    () => fetch("/api/user").then((response) => response.json()),
    [],
  );
  const user = useAsyncState(userPromise);

  if (!user) return <span>Loading...</span>;
  return <span>{user.name}</span>;
}
```

The hook returns `undefined` until a promise resolves. Keep promise inputs
stable between renders (for example, with `useMemo`) to avoid restarting the
work on every render. Results from outdated inputs are ignored. Handle promise
rejections before passing them to the hook; the hook only exposes resolved
values.
