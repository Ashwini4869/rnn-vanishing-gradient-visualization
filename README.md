# RNN Vanishing Gradient Problem Visualization

An interactive web application that visualizes the vanishing gradient problem in Recurrent Neural Networks (RNNs). This tool demonstrates how gradients exponentially decay as they backpropagate through time, making it difficult for RNNs to learn long-term dependencies.

> ⚠️ **Warning**: This project was vibe-coded and is intended for educational/visualization purposes. The gradient computation is a simplified simulation and may not reflect exact mathematical behavior of real RNN implementations.

## Features

- **Interactive Controls**: Adjust sequence length, activation function, and weight scale in real-time
- **Live Visualization**: Watch gradients decay exponentially as they flow backward through time
- **Multiple Activation Functions**: Compare how tanh, sigmoid, and ReLU activations affect gradient flow
- **Statistics Dashboard**: View initial gradient, final gradient, and decay ratio metrics
- **Log Scale Chart**: Visualize gradient decay on a logarithmic scale for better clarity

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Recharts** - Chart visualization library
- **Tailwind CSS** - Utility-first CSS framework

## Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rnn-vanishing-gradient-visualization
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Production Build

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Usage

1. **Sequence Length**: Use the slider to adjust the number of timesteps (5-50). Longer sequences show more dramatic gradient decay.

2. **Activation Function**: Choose between:
   - **tanh**: Typical activation, shows moderate gradient decay
   - **sigmoid**: Saturating activation, causes faster gradient vanishing
   - **ReLU**: Non-saturating activation, better gradient flow

3. **Weight Scale**: Adjust the weight magnitude (0.1-1.5). Smaller weights (<1) combined with saturating activations cause gradients to vanish more quickly.

The visualization updates in real-time as you adjust these parameters, showing how different configurations affect gradient flow through the RNN.

## Understanding the Visualization

- **Gradient Magnitude**: Shows how the gradient value changes as it flows backward through time
- **Log Scale**: The Y-axis uses a logarithmic scale to better visualize exponential decay
- **Initial Gradient**: The gradient value at the output (typically 1.0)
- **Final Gradient**: The gradient value after backpropagating through all timesteps
- **Decay Ratio**: The ratio of final to initial gradient, showing how much information is lost

## Project Structure

```
rnn-vanishing-gradient-visualization/
├── app/
│   ├── page.tsx          # Main visualization component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/               # Static assets
├── package.json         # Dependencies
└── README.md            # This file
```

## License

This project is open source and available under the MIT License.
