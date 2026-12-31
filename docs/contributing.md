# Developer Guide

## Local Development

Use Node.js 24 (24.15.0 or later) or 26 (26.13.0 or later). With nvm, run these commands from the repository root to start the example app:

```sh
nvm install
nvm use
corepack enable yarn
yarn install
yarn start
```

In an existing shell, run `nvm use` before starting the app. Open [InfraWallet](http://localhost:3000/infrawallet) and sign in as a guest. The frontend runs on port 3000 and needs the backend on port 7007.

You can also serve the plugin in isolation by running `yarn start` in the plugin directory.
This method of serving the plugin provides quicker iteration speed and a faster startup and hot reloads.
It is only meant for local development, and the setup for it can be found inside a plugin's `dev` directory (e.g., `plugins/infrawallet/dev`).

In case you would like to contribute to the frontend part of InfraWallet, you can use the MockClient for cost data generation and there is no need to have real cloud integrations. To do this you can add the following configuration to your `app-config.local.yaml` file:

```yaml
backend:
  infraWallet:
    integrations:
      mock:
        - name: demo-mock-data
```

### Pre-commit Hook

We use [Husky](https://typicode.github.io/husky/){target="\_blank"} to set up a pre-commit hook that runs the linter, type checker and
code formatter before committing. Run `git config core.hooksPath .husky` from the root folder of this repo to enable it.

## How to Support a New Provider?

In InfraWallet, all the cost data fetched from different providers are transformed into a generic format:

```typescript
export type Report = {
  // the unique ID of a provider account, defined in app-config.yaml
  id: string;
  // other dimensions such as category, service, a tag, etc.
  [dimension: string]: string | { [period: string]: number } | undefined;
  // cost reports in the following format ["period": cost]
  // e.g., ["2024-01": 12.23, "2024-02": 23.21] (monthly)
  //       ["2024-01-10": 9.23, "2024-01-11": 10.21] (daily)
  reports?: {
    [period: string]: number;
  };
};
```

For example, here is a report returned from InfraWallet backend:

```json
{
  "id": "my-aws-dev-account",
  "provider": "aws",
  "category": "Infrastructure",
  "service": "EC2",
  "reports": {
    "2024-01": 12.23,
    "2024-02": 23.21
  }
}
```

The aggregation is done by the frontend after getting all the needed cost reports. This means that as long as the backend returns more cost reports in the same format, InfraWallet can always aggregate and visualize the costs.

When adding a new provider, you need to implement a client based on the abstract class [InfraWalletClient](https://github.com/electrolux-oss/infrawallet/blob/main/plugins/infrawallet-backend/src/cost-clients/InfraWalletClient.ts). Check [AwsClient.ts](https://github.com/electrolux-oss/infrawallet/blob/main/plugins/infrawallet-backend/src/cost-clients/AwsClient.ts) and [AzureClient.ts](https://github.com/electrolux-oss/infrawallet/blob/main/plugins/infrawallet-backend/src/cost-clients/AzureClient.ts) as examples.
