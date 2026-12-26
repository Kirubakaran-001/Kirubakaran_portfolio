export const PROJECT_CATEGORIES = [
  'All',
  'Digital Design',
  'VLSI',
  'FPGA',
  'Embedded Systems',
  'IoT'
];

export const PROJECTS = [
  {
    id: '8bit-fpga-cpu',
    title: '8-bit FPGA CPU',
    subtitle: 'Custom 16-Opcode RTL Processor · Xilinx Spartan-7',
    categories: ['Digital Design', 'FPGA'],
    overview:
      'Custom 8-bit SAP-inspired accumulator processor designed from scratch in synthesizable Verilog-2001 and implemented on a Xilinx Spartan-7 (XC7S50) FPGA with a 16-instruction ISA, runtime RAM programming, hardware POPCNT/THRESHOLD instructions, and multiplexed 7-segment output.',
    problemStatement:
      'Basic academic CPU designs often omit hardware-level execution visibility, custom ALU extensions, and runtime memory loading. This project builds a fully self-contained, FPGA-verified 8-bit processor with real-time clock stepping and deterministic state control.',
    architecture:
      'Shared 8-bit internal bus (bus_mux.v) interconnects a 4-bit Program Counter, MAR, 8-bit Instruction Register, Accumulator (Reg A), B-Register, Output Register, and 3-bit Flag Register (Carry, Zero, Threshold). A 5-phase T-state control unit drives Harvard-split 16x8 Instruction and Data RAMs (with external prog_mode/prog_we write access) and an 8-operation combinational ALU supporting ADD, SUB, AND, OR, SHL, POPCNT, and THRESHOLD.',
    contribution:
      'Architected and coded the modular Verilog RTL datapath, 16-opcode micro-sequencer, Harvard-split RAM interface, and 7-segment display driver. Authored the self-checking testbench covering all 16 instructions and flag edge cases, and closed Vivado synthesis, placement, and routing.',
    technologies: [
      'Verilog HDL',
      'Xilinx Vivado 2025.1',
      'Spartan-7 (XC7S50)',
      'Vivado XSim',
      'Custom 16-Opcode ISA',
      '7-Segment Driver'
    ],
    implementationDetails: [
      '43/43 self-checking testbench assertions passed (0 failures) across all 16 ISA opcodes and clock-speed switches.',
      'Post-placement Vivado 2025.1 utilization on xc7s50csga324-1: 305 Slice LUTs (0.94%), 361 Flip-Flops (0.55%), 32 F7 Muxes, 0 Latches, 0 BRAM, 0 DSP.',
      'Post-route timing & power: WNS +2.599 ns, WHS +0.060 ns (0 failing of 907 endpoints), 0.115 W total on-chip power at 25.6 °C junction temp.'
    ],
    githubUrl: 'https://github.com/Kirubakaran-001',
    githubLabel: 'GitHub Profile',
    images: [
      { src: '/projects/cpu-arch.png', caption: '8-bit CPU Datapath, Control Unit & Memory Architecture' },
      { src: '/projects/cpu-wave.png', caption: 'Vivado XSim Self-Checking Simulation (43/43 Passed, 0 Failed)' },
      { src: '/projects/cpu-timing.png', caption: 'Vivado Routed Timing Summary (WNS +2.599 ns, 0 Failing Endpoints)' },
      { src: '/projects/cpu-power.png', caption: 'Vivado Implemented Power Report (0.115 W On-Chip Power)' }
    ]
  },
  {
    id: 'tpu-int8-accelerator',
    title: 'TPU-inspired INT8 FPGA Accelerator',
    subtitle: '8x8 Systolic Array CNN Accelerator · Spartan-7 Boolean Board',
    categories: ['Digital Design', 'FPGA'],
    overview:
      'Parameterized INT8 Tensor Processing Unit implementing an 8x8 weight-stationary systolic array (64 MAC PEs) with INT32 accumulation, ReLU activation, requantization, and 2x2 max-pooling on a RealDigital Spartan-7 Boolean Board, paired with a Python host GUI and CRC-16 UART link.',
    problemStatement:
      'Convolutional neural networks rely on dense INT8 multiply-accumulate reuse that general-purpose cores struggle to sustain, while commercial TPUs hide cycle-level operand skewing, quantization rounding, and host-accelerator verification.',
    architecture:
      '19-module Verilog RTL pipeline comprising a controller FSM, im2col tile scheduler (lowering 3x3 convolutions into K=8 tiles), weight/input skew buffers, 8x8 INT8 systolic array (64 PEs), output deskewer, INT32 accumulators, and scale/ReLU/2x2 max-pool stage backed by 16 KB Image BRAM and 8 KB Feature BRAM. Host transfers use 115,200-baud UART with CRC-16-CCITT and stop-and-wait ARQ.',
    contribution:
      'Developed the Python host GUI application (tpu_host.py) for image upload, 8-kernel filter configuration, INT8 data formatting, and feature-map visualization. Implemented the bit-exact Python/NumPy golden reference model for pixel-level FPGA output verification and supported end-to-end hardware debugging.',
    technologies: [
      'Verilog HDL',
      'Xilinx Vivado',
      'Spartan-7 Boolean Board',
      'Python & NumPy',
      'pySerial',
      'UART + CRC-16 ARQ'
    ],
    implementationDetails: [
      'Vivado 100 MHz implementation (xc7s50csga324-1): 11,646 Slice LUTs (35.72%), 10,961 FFs (16.81%), 10.5 BRAM tiles (14.00%), 16 DSP48E1 slices (13.33%).',
      'Timing & power at 100 MHz: WNS +0.663 ns (~107 MHz max), WHS +0.027 ns, 0 failing of 26,850 endpoints, 0.114 W total on-chip power.',
      '12.8 GOPS peak array throughput with 100% bit-exact match (0 mismatched bytes across 1,800 output pixels and 8 filters) vs. NumPy golden model. End-to-end throughput is bounded by the 115,200-baud UART link and single-port BRAM fetch.'
    ],
    githubUrl: 'https://github.com/Kirubakaran-001',
    githubLabel: 'GitHub Profile',
    images: [
      { src: '/projects/tpu-arch.jpg', caption: 'INT8 Systolic-Array TPU System Block Diagram on Spartan-7' },
      { src: '/projects/tpu-gui.png', caption: 'Python Host GUI Showing 8 Feature Maps & 100% Bit-Exact Match' },
      { src: '/projects/tpu-board.png', caption: 'RealDigital Boolean Board Running the TPU Accelerator' }
    ]
  },
  {
    id: 'picorv32-riscv-soc',
    title: 'PicoRV32 RISC-V Custom SoC',
    subtitle: 'PicoRV32-Based Sensor Processing SoC for Navigation & Telemetry',
    categories: ['Digital Design', 'FPGA', 'Embedded Systems'],
    containPreview: true,
    overview:
      'Custom 32-bit RISC-V System-on-Chip built around a PicoRV32 RV32IMC processor on a Xilinx Spartan-7 FPGA for real-time sensor acquisition and hardware-accelerated numerical processing, integrating ADXL345 accelerometer and BMP180 barometric sensors, MMIO-mapped IEEE-754 FP64 multiplier and Posit MAC accelerators, I2C, UART telemetry, and an optional 16x2 I2C LCD.',
    problemStatement:
      'Software floating-point emulation on resource-constrained RISC-V cores incurs high cycle counts during sensor calibration and numerical filtering, limiting real-time telemetry and motivating dedicated MMIO hardware accelerators.',
    architecture:
      'The PicoRV32 CPU interfaces via an MMIO address decoder and bus to internal RAM, I2C sensor controller (acquiring X/Y/Z acceleration from ADXL345 and pressure/temperature from BMP180), dedicated IEEE-754 binary64 FP64 multiplier and Posit MAC accelerators, timer/GPIO peripherals, UART PC telemetry controller, and an optional 16x2 I2C LCD display. No native FP64/Posit ISA instructions are implied; all accelerator calls execute through MMIO load/store transactions.',
    contribution:
      'Integrated the PicoRV32 core, MMIO address crossbar, peripheral wrappers, and Spartan-7 board constraints (soc_top_spartan7.v), and developed bare-metal C drivers (soc_regs.h, main.c) for ADXL345/BMP180 acquisition, BMP180 compensation, and accelerator profiling. Also debugged memory wrap-around, stack pointer bounds, and rdcycle counters on the companion UART bootloader SoC.',
    technologies: [
      'PicoRV32 RV32IMC',
      'Verilog HDL',
      'Xilinx Spartan-7 FPGA',
      'IEEE-754 FP64 Multiplier',
      'Posit MAC Accelerator',
      'MMIO / I2C / UART',
      'Bare-Metal C'
    ],
    implementationDetails: [
      'Vivado synthesis on Spartan-7 (xc7s50csga324-1): 3,995 Slice LUTs (12.25%), 1,843 FFs (2.83%), 4 RAMB36E1 (5.33%), 6 DSP48E1 (5.00%).',
      'Static timing at 50 MHz: WNS +5.321 ns, WHS +0.109 ns, 0 failing across 5,808 endpoints.',
      'Verified ADXL345 + BMP180 sensor readout and UART telemetry pipeline; FPGA research prototype (not flight-qualified navigation hardware).'
    ],
    githubUrl: 'https://github.com/Kirubakaran-001',
    githubLabel: 'GitHub Profile',
    images: [
      {
        src: '/images/picorv32-architecture-poster.jpg',
        caption: 'PicoRV32-Based Sensor Processing SoC for Navigation & Telemetry — System Architecture Poster'
      },
      {
        src: '/projects/riscv-ports.png',
        caption: 'Vivado Spartan-7 Physical I/O Port & Constraint Mapping'
      }
    ]
  },
  {
    id: 'bit-sentinel',
    title: 'Bit Sentinel',
    subtitle: 'CNC Drill Bit Wear & Breakage Detection · ESP32-S3 & Edge ML',
    categories: ['Embedded Systems', 'IoT'],
    overview:
      'Industrial IoT predictive maintenance platform for PCB and CNC drilling machines combining ESP32-S3 multi-sensor acquisition, a custom KiCad PCB, a scikit-learn Random Forest classifier, and a live monitoring dashboard to classify tool health as Normal, Moderate Blunt, or Warning/Broken.',
    problemStatement:
      'Blunt drill bits cause burrs, resin smear, and thermal damage on PCBs, while unexpected breakage destroys workpieces and causes unplanned downtime; fixed-interval tool changes waste usable bit life.',
    architecture:
      'ESP32-S3 acquires 3-axis vibration RMS (MPU-6050 via I2C), motor current (ACS712 via ADC), spindle RPM (IR optical interrupt), and temperature, driving a local 0.96" OLED and BC847-switched buzzer/LED alerts on a custom KiCad PCB. Telemetry streams via Firebase RTDB (or local Flask endpoint) to bridge.py, which calibrates features and runs Random Forest inference (also exported to esp32_inference/drill_model.h).',
    contribution:
      'Built the hardware prototype and custom KiCad schematic/PCB integration, developed ESP32-S3 sensor acquisition and local alert firmware, and validated end-to-end telemetry streaming and live dashboard integration.',
    technologies: [
      'ESP32-S3',
      'KiCad PCB',
      'MPU-6050 / ACS712 / IR RPM',
      'Embedded C++',
      'Python (scikit-learn, Flask)',
      'Firebase RTDB'
    ],
    implementationDetails: [
      '100-tree Random Forest classifier trained on 1,500 calibrated samples across 6 features with median imputation and 0.5%-99.5% quantile clipping.',
      'Verified evaluation metrics: 98.33% test accuracy, 98.31% balanced accuracy, 0.9989 ROC-AUC (OvR Macro), and 0.9854 5-fold CV Macro-F1.',
      'Dataset (drillguard_v2_1500.csv) uses calibrated synthetic baselines and live telemetry runs on cell DR-01 (comparison cells DR-02 to DR-04 are simulated references).'
    ],
    githubUrl: 'https://github.com/THARENEESH/Hardware_Hackathon4.0_Bit-Sentinel',
    githubLabel: 'GitHub Repo',
    images: [
      { src: '/projects/bitsentinel-proto.jpg', caption: 'Live ESP32-S3 Hardware Prototype & Real-Time Web Dashboard' },
      { src: '/projects/bitsentinel-pcb.jpg', caption: 'Custom 2-Layer KiCad PCB Layout (bit_sentinel.kicad_pcb)' },
      { src: '/projects/bitsentinel-sch.jpg', caption: 'KiCad Hardware Schematic (ESP32-S3, MPU-6050, ACS712, OLED, Buzzer)' },
      { src: '/projects/bitsentinel-fi.png', caption: 'Random Forest Feature Importance Across 6 Sensor Inputs' }
    ]
  },
  {
    id: 'cadence-rtl-vlsi',
    title: 'Cadence RTL / VLSI Projects',
    subtitle: 'Semi-Custom RTL-to-GDSII Flow · Cadence 90nm GPDK',
    categories: ['Digital Design', 'VLSI'],
    overview:
      'Complete semi-custom ASIC RTL-to-GDSII implementation of a parameterized N-bit synchronous up/down counter with enable, synchronous reset, and overflow/underflow flag using Cadence EDA tools on 90nm GPDK, alongside VSD RISC-V SoC tapeout toolchain setup (Yosys, Icarus Verilog, GTKWave).',
    problemStatement:
      'Moving from synthesizable RTL to a manufacturable physical layout requires clean sequential modeling, timing constraints, standard-cell synthesis, floorplanning, clock tree synthesis, routing, and physical sign-off.',
    architecture:
      'Parameterized Verilog RTL (updown_counter #(N)) verified via self-checking testbenches in Cadence nclaunch, Xcelium, and SimVision; synthesized with 90nm GPDK standard cells and .sdc constraints in Cadence Genus; physically implemented through floorplanning, VDD/VSS power rings, placement, CTS, routing, DRC/LVS, and GDSII stream-out in Cadence Innovus 21.15.',
    contribution:
      'Authored the synthesizable Verilog RTL and verification testbench, analyzed cycle-accurate SimVision waveforms, executed Genus synthesis and Innovus physical design scripts (run.tcl to up_down_counter.gds), and documented the end-to-end RTL-to-GDSII methodology.',
    technologies: [
      'Verilog HDL',
      'Cadence nclaunch & Xcelium',
      'Cadence SimVision',
      'Cadence Genus',
      'Cadence Innovus 21.15',
      'GPDK 90nm / GDSII',
      'Yosys & Icarus Verilog'
    ],
    implementationDetails: [
      'SimVision functional verification passed across bidirectional up/down modes, enable gating, synchronous reset, and overflow/underflow assertion.',
      'Completed placement, CTS, multi-layer metal routing, DRC/LVS checks, and GDSII generation (up_down_counter.gds) in Cadence Innovus.',
      'Implemented on non-foundry Cadence 90nm GPDK for academic/prototyping validation rather than silicon fabrication.'
    ],
    githubUrl: 'https://github.com/Kirubakaran-001/CADENCE-N-BIT-UPDOWN-COUNTER',
    githubLabel: 'GitHub Repo',
    secondaryUrl: 'https://github.com/Kirubakaran-001/VSD_riscv_tapout_week_0',
    secondaryLabel: 'VSD Tapout Repo',
    images: [
      { src: '/projects/cadence-pd.png', caption: 'Cadence Innovus 21.15 Routed Physical Layout & Power Ring' },
      { src: '/projects/cadence-sim.png', caption: 'Cadence SimVision Functional Verification Waveform' },
      { src: '/projects/cadence-gds.png', caption: 'Generated GDSII Layout Output (up_down_counter.gds)' }
    ]
  },
  {
    id: 'quah2o',
    title: 'QUAH2O',
    subtitle: 'Portable Water Quality Intelligence · Edge Sensing & Cloud',
    categories: ['Embedded Systems', 'IoT'],
    overview:
      'Portable multi-parameter water quality monitoring and WHO potability intelligence system integrating pH, TDS, Turbidity, and ORP sensors with a 16-bit ADS1115 ADC, Raspberry Pi 4 edge node, Nextion HMI, and a Firebase-hosted analytics dashboard.',
    problemStatement:
      'Low-cost field water testers typically omit Oxidation-Reduction Potential (ORP) sensing and lack real-time cloud logging, delaying contamination alerts and WHO potability verification across distributed water sources.',
    architecture:
      'Analog pH, TDS, Turbidity, and ORP probes interface through a 4-channel 16-bit ADS1115 ADC over I2C to a Raspberry Pi 4 edge controller. Python services calibrate readings, update a local Nextion HMI over UART (Drinkable/NonDrinkable status), and sync telemetry via HTTP to a Firebase-hosted web platform with WHO scoring (0-100), 24h logs, Community Health node map, and Source Comparison.',
    contribution:
      'Led sensor interfacing via the ADS1115 I2C ADC across pH, TDS, Turbidity, and ORP channels, implemented Raspberry Pi 4 Python acquisition and Nextion UART communication, and contributed to the web dashboard and Firebase hosting deployment.',
    technologies: [
      'Raspberry Pi 4',
      'ADS1115 (16-bit I2C ADC)',
      'pH / TDS / Turbidity / ORP',
      'Nextion HMI (UART)',
      'Python',
      'Firebase Hosting'
    ],
    implementationDetails: [
      '16-bit ADC acquisition (0-65535 raw range) with multi-point calibration and WHO potability thresholds (pH 6.5-8.5, TDS <= 500 ppm, Turbidity <= 5 NTU, ORP 650-800 mV).',
      'Multi-node web dashboard supporting real-time telemetry, Community Health status mapping, and side-by-side Source Comparison.',
      'Shortlisted to the Final Round of the DDWS Innovation Challenge (Ministry of Jal Shakti & IIT Madras); staged for extended field pilot calibration.'
    ],
    githubUrl: 'https://github.com/Kirubakaran-001/QUAH2O',
    githubLabel: 'GitHub Repo',
    images: [
      { src: '/projects/quah2o-telemetry.png', caption: 'QUAH2O 24h Sensor Telemetry, WHO Potability Score & AI Insight' },
      { src: '/projects/quah2o-community.png', caption: 'Multi-Node Community Health Monitoring View' },
      { src: '/projects/quah2o-compare.png', caption: 'Source-to-Source Water Quality Comparison Dashboard' }
    ]
  }
];
