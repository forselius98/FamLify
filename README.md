# FamLify

### One family. One Place. Better everyday life.

FamLify is a family organisation prototype designed to make everyday family life easier. It brings family activities, shared calenders, household tasks and blockchain-based reward system together in one place.

## Features

### Parent Dashboard

- View an overview of family activities and tasks.
- Create household tasks and assign them to children.
- Set point reward for tasks.
- Review and approve completed tasks.
- Award points through a smart contract.
- View task history and family progress.

### Child Dashbord

- View tasks assigned to the selected child profile.
- Mark tasks as completed.
- Track approval status.
- View accumulated family points.
- Access the shared family calender.

### Family Calender

- Create and view family activities.
- Assign activities to a child or everyone.
- View activities from both parent and child dashboards.

### Blockchain Reward System

- Built on the Ethereum Sepolia test network.
- Uses a Solidity smart contract with OpenZeppelin AccessControl.
- Only authorised parent wallets can award points.
- Each child has a pseudonymous identifier.
- Points are stored on-chain and are non-transferable.
- Points have no monetary value.

### Technology Stack

- **Frontend**: Next.js, React and TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Solidity, Ethereum Sepolia
- **Smart Contract**: OpenZeppelin AccessControl
- **Wallet Integration**: Wagmi, Viem and MetaMask
- **LocalStorage**: Browser localStorage

## Get Started

- Node.js and npm
- MetaMask browser extension
- An Ethereum Sepolia wallet with test ETH for transaction

## Installation

Clone the Repository:
git clone https://git.com/forselius98/FamLify.git
cd FamLify

**Install dependencies**:
npm install

### Environment Varibles

Create a .env.local file in the prodject root and add the deployed smart contract address:
NEXT_PUBLIC_FAMILY_POINTS_ADDRESS=0xB205e942e7588fD2eE9f6855f277Ec4BF0882610

### Run the Development Server

npm run dev
Open http://localhost:3000 in your browser.

### Smart Contract

The FamLify smart contract is deployed on the Ethereum Sepolia test network.
**NetWork**: Sepolia
**Contract address**: 0xB205e942e7588fD2eE9f6855f277Ec4BF0882610
**Explorer**: View contract on Sepolia Etherscan.

The contract manages family points and parent permissions. Parents must authorised by the contract administrator before they can award points.

### Prototype Limitations

FamLify is a prototype developed as part of a graduation prodject.

- The application uses predefined demo profiles rether than a full authentication system.
- Tasks and calender activities are stroed in browser LocalStorage.
- LocalStorage data is browser- and device-specific and is not Synchronised between users.
- Family points are stored on the Sepolia test network and have no monetary value.
- Children do not need individual blockchain wallets.
- The prototype is not intended for production use.

### Future Development

Potential future improvments include:

- User Authentication and family account management.
- A shared backend database for synchronised family data.
- More customisation options for family profiles and tasks.
- Futher accessibility and usability improvments.

## Wireframes

### Computer

![Landing page of FamLify](Images/Overview.png)
![FamilyCalender page](Images/FamilyCalender.png)
![Assigment board view](Images/AssigmentBoard.png)

### Mobile

![Mobile view for the landing page](Images/OverviewMobile.png)![Mobile view for the calender](Images/FamilyCalenderMobile.png)![Mobile view for the assigments](Images/AssigmentBoardMobile.png)
