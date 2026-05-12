# Industrial Assembly Knowledge Base

This document is the knowledge source for the AssemblyRAG Concierge agent.
It contains procedures, tools, defects, and certifications used across a
representative industrial assembly line. All identifiers are synthetic.

---

## Reference Tables

### Tool Registry

| Tool ID | Name                       | Calibration Required | Notes                                  |
|---------|----------------------------|----------------------|----------------------------------------|
| T-001   | Torque wrench (10–80 Nm)   | Yes (annual)         | Star pattern application only          |
| T-002   | Hydraulic bearing puller   | No                   | 5-ton capacity                         |
| T-003   | Belt tension gauge         | Yes (annual)         | Sonic frequency type                   |
| T-004   | Laser shaft alignment tool | Yes (semi-annual)    | Bluetooth-enabled, paired to tablet    |
| T-005   | Digital multimeter         | Yes (annual)         | CAT IV 600V rated                      |
| T-006   | Pressure gauge (0–400 bar) | Yes (annual)         | Glycerin-filled, 0.5% accuracy         |
| T-019   | Dial indicator set         | Yes (annual)         | 0.01 mm resolution                     |
| T-024   | Hex key set (metric)       | No                   | 1.5 mm to 17 mm                        |
| T-031   | Crimping tool, insulated   | No                   | 0.5–6 mm² wire                         |
| T-042   | Thermal imaging camera     | Yes (annual)         | -20 to 550 °C range                    |

### Defect Catalogue

| Defect ID | Name                       | Severity | Typical Root Cause                     |
|-----------|----------------------------|----------|----------------------------------------|
| D-001     | Shaft misalignment         | High     | Skipped laser alignment step           |
| D-002     | Premature bearing wear     | High     | Misalignment or contamination          |
| D-003     | Belt slippage              | Medium   | Insufficient tension                   |
| D-004     | Over-torquing              | Medium   | Wrong torque sequence or value         |
| D-005     | Wire feed inconsistency    | Medium   | Worn liner or incorrect tension        |
| D-006     | Pressure drop              | High     | Seal failure or valve fouling          |
| D-007     | Tube fouling               | Low      | Skipped chemical cleaning cycle        |
| D-008     | Safety interlock failure   | Critical | Sensor misalignment or wiring fault    |

### Certification Registry

| Certification | Description                            | Required For                  |
|---------------|----------------------------------------|-------------------------------|
| CERT-3        | Mechanical assembly, level 2           | Most rotating-equipment work  |
| CERT-5        | Electrical, low-voltage (< 1000 V)     | Panel and PLC work            |
| CERT-7        | Lockout/Tagout (LOTO) authorized       | All energised equipment work  |
| CERT-9        | Robotic system safe handling           | Robot teach-pendant work      |
| CERT-12       | Hydraulic systems, level 1             | Pressurised hydraulic work    |

---

## Procedures

### PRC-014: Pump Coupling Alignment

- **Equipment:** Centrifugal Pump P-200
- **Estimated Duration:** 95 minutes
- **Criticality:** High
- **Required Certifications:** CERT-3, CERT-7

**Steps**

1. Apply lockout/tagout (LOTO) to the pump motor disconnect.
2. Remove the coupling guard and set aside.
3. Mount the laser alignment tool (T-004) on both shafts.
4. Measure parallel and angular offset; record initial values.
5. Adjust pump position with shim packs to within 0.05 mm tolerance.
6. Tighten foot bolts to 45 Nm using the torque wrench (T-001) in a star pattern.
7. Re-measure with the dial indicator (T-019) to confirm.
8. Reinstall the coupling guard.
9. Remove LOTO and bump-test the motor.

**Tools Required:** T-001, T-004, T-019, T-024
**Common Defects:** D-001 (misalignment), D-004 (over-torquing)

---

### PRC-015: Motor Bearing Replacement

- **Equipment:** Three-phase induction motor, NEMA 250 frame
- **Estimated Duration:** 180 minutes
- **Criticality:** High
- **Required Certifications:** CERT-3, CERT-7

**Steps**

1. Apply LOTO to the motor disconnect.
2. Decouple the motor from the driven equipment.
3. Remove the motor end-bell using a hex key set (T-024).
4. Extract the worn bearing with the hydraulic bearing puller (T-002).
5. Inspect the shaft and housing for scoring; report any damage.
6. Heat the new bearing in an induction heater to 100 °C (verify with T-042).
7. Slide the heated bearing onto the shaft until seated; do not hammer.
8. Reassemble the end-bell and torque bolts to 30 Nm with T-001.
9. Manually rotate the rotor to confirm free movement.
10. Remove LOTO and re-couple to the driven equipment.

**Tools Required:** T-001, T-002, T-024, T-042
**Common Defects:** D-002 (premature bearing wear), D-004 (over-torquing)

---

### PRC-016: Conveyor Belt Tensioning

- **Equipment:** Belt conveyor BC-08, 600 mm wide
- **Estimated Duration:** 40 minutes
- **Criticality:** Medium
- **Required Certifications:** CERT-3, CERT-7

**Steps**

1. Apply LOTO to the conveyor drive motor.
2. Remove the inspection cover from the take-up housing.
3. Measure current belt tension with the sonic gauge (T-003).
4. Reference the OEM tension chart for belt length and width.
5. Adjust the take-up screws symmetrically on both sides.
6. Re-measure tension; iterate until reading is within ±5 % of target.
7. Lock the take-up screws and reinstall the inspection cover.
8. Remove LOTO and run the conveyor empty for 5 minutes; verify tracking.

**Tools Required:** T-003, T-024
**Common Defects:** D-003 (belt slippage)

---

### PRC-017: Robotic Arm End-Effector Calibration

- **Equipment:** 6-axis industrial robot, payload 20 kg
- **Estimated Duration:** 60 minutes
- **Criticality:** High
- **Required Certifications:** CERT-9

**Steps**

1. Place the robot in teach mode at reduced speed (< 250 mm/s).
2. Mount the calibration tip on the end-effector flange.
3. Navigate the tip to the four reference fixtures on the calibration jig.
4. Record TCP (tool center point) offsets on the teach pendant.
5. Run the controller's auto-calibration routine.
6. Verify accuracy by jogging to a fifth reference point; deviation must be < 0.2 mm.
7. Save the new TCP definition and tag it with date and operator ID.
8. Return the robot to automatic mode and run a dry-cycle.

**Tools Required:** T-024
**Common Defects:** None catalogued; deviation > 0.2 mm requires rework.

---

### PRC-018: Hydraulic System Pressure Test

- **Equipment:** Hydraulic power unit HPU-12, 250 bar working pressure
- **Estimated Duration:** 75 minutes
- **Criticality:** High
- **Required Certifications:** CERT-7, CERT-12

**Steps**

1. Confirm the system is depressurised; verify with pressure gauge (T-006).
2. Apply LOTO to the HPU electrical supply.
3. Connect the calibrated test gauge to the high-pressure test port.
4. Remove LOTO and start the HPU; ramp slowly to 50 % working pressure.
5. Hold for 5 minutes; check all fittings with a thermal camera (T-042) for leak signatures.
6. Ramp to 100 % working pressure; hold for 10 minutes.
7. Ramp to 110 % (test pressure); hold for 3 minutes — do not exceed.
8. Depressurise gradually over 2 minutes.
9. Re-apply LOTO, disconnect the test gauge, and reinstall the port cap.
10. Document pressures, hold times, and any observations in the maintenance log.

**Tools Required:** T-006, T-042
**Common Defects:** D-006 (pressure drop)

---

### PRC-019: PLC Firmware Update

- **Equipment:** Programmable Logic Controller, Siemens S7-1500 family
- **Estimated Duration:** 50 minutes
- **Criticality:** High
- **Required Certifications:** CERT-5

**Steps**

1. Notify production control; obtain written downtime authorisation.
2. Back up the current PLC program and data blocks to engineering workstation.
3. Verify the firmware package checksum against the vendor portal.
4. Place the PLC in STOP mode via the engineering workstation.
5. Initiate the firmware update from the workstation; do not power-cycle.
6. Monitor progress; the update typically completes in 8–12 minutes.
7. After completion, restore the program if required and place the PLC in RUN.
8. Verify I/O states match expected values using a multimeter (T-005) on a sample of 5 inputs and 5 outputs.
9. Document the new firmware version and update timestamp.

**Tools Required:** T-005
**Common Defects:** None catalogued; failed updates require vendor support.

---

### PRC-020: Welding Robot Wire Feed Adjustment

- **Equipment:** MIG welding robot, integrated wire feeder
- **Estimated Duration:** 30 minutes
- **Criticality:** Medium
- **Required Certifications:** CERT-9

**Steps**

1. Place the robot in teach mode; disable arc start.
2. Open the wire feeder cover.
3. Inspect the drive rolls for grooving or contamination; clean as required.
4. Verify the liner is undamaged across its full length.
5. Set the drive roll tension to the value specified for the wire diameter in use.
6. Feed 300 mm of wire by hand-trigger; confirm smooth, consistent feed.
7. Close the feeder cover and re-enable arc start.
8. Run a 100 mm test bead on a scrap coupon; inspect for porosity or inconsistent fusion.

**Tools Required:** T-031
**Common Defects:** D-005 (wire feed inconsistency)

---

### PRC-021: Compressor Valve Inspection

- **Equipment:** Reciprocating air compressor, 30 kW
- **Estimated Duration:** 120 minutes
- **Criticality:** High
- **Required Certifications:** CERT-3, CERT-7

**Steps**

1. Apply LOTO to the compressor electrical supply.
2. Bleed all pressure from the receiver tank; confirm 0 bar on gauge T-006.
3. Remove the valve cover plates from cylinder 1.
4. Extract suction and discharge valve assemblies.
5. Inspect plates and seats for pitting, cracks, or carbon buildup.
6. Replace any plate showing wear deeper than 0.1 mm.
7. Reinstall valves with new gaskets; torque cover bolts to 25 Nm using T-001.
8. Repeat for remaining cylinders.
9. Remove LOTO; start the compressor and verify normal load behaviour.

**Tools Required:** T-001, T-006, T-024
**Common Defects:** D-006 (pressure drop), D-004 (over-torquing)

---

### PRC-022: Heat Exchanger Tube Cleaning

- **Equipment:** Shell-and-tube heat exchanger, HX-04
- **Estimated Duration:** 240 minutes
- **Criticality:** Medium
- **Required Certifications:** CERT-3, CERT-7, CERT-12

**Steps**

1. Isolate the exchanger from process flow; close inlet and outlet valves.
2. Drain both sides; apply LOTO to the associated pumps.
3. Remove the channel head cover bolts using T-024.
4. Lift the channel head with appropriate lifting gear.
5. Inspect tube ends for fouling; photograph and document severity.
6. Pass cleaning brushes through each tube; flush with the approved cleaning solution.
7. Rinse with clean water until effluent runs clear.
8. Inspect for any tube damage exposed by cleaning; tag tubes requiring plugging.
9. Reinstall the channel head with new gasket; torque bolts to 60 Nm using T-001 in a cross pattern.
10. Remove LOTO; pressurise gradually and check for leaks with T-042.

**Tools Required:** T-001, T-024, T-042
**Common Defects:** D-007 (tube fouling), D-006 (pressure drop after restart)

---

### PRC-023: Safety Interlock Verification

- **Equipment:** Machine guarding interlocks, category 3
- **Estimated Duration:** 45 minutes
- **Criticality:** Critical
- **Required Certifications:** CERT-5, CERT-7

**Steps**

1. Notify operators and post "test in progress" signage at the work cell.
2. Place the machine in test mode at the safety controller.
3. For each guarded door, open the door while the cell is in cycle.
4. Verify the cell stops within the specified reaction time.
5. Measure interlock contact resistance with the multimeter (T-005).
6. Check mounting screws for tightness; verify no actuator misalignment.
7. Restore each door and confirm the cell can be re-armed.
8. Document each interlock's pass/fail status in the safety register.
9. Any failure triggers an immediate work-stop and a D-008 defect report.

**Tools Required:** T-005, T-024
**Common Defects:** D-008 (interlock failure)

---

## Frequently Asked Questions

**Q: Which procedures need lockout/tagout?**
Every procedure involving energised mechanical, electrical, or hydraulic equipment.
PRC-014, PRC-015, PRC-016, PRC-018, PRC-021, PRC-022, and PRC-023 all require LOTO and CERT-7.

**Q: Which procedures involve high or critical-criticality work?**
High: PRC-014, PRC-015, PRC-017, PRC-018, PRC-019, PRC-021.
Critical: PRC-023.

**Q: What is the most severe defect for rotating equipment?**
D-002 (premature bearing wear) is high-severity and is typically caused by
upstream issues such as D-001 (misalignment).

**Q: Which tools require annual calibration?**
T-001, T-003, T-005, T-006, T-019, and T-042. T-004 requires semi-annual calibration.

**Q: What is the longest-duration procedure?**
PRC-022 (heat exchanger tube cleaning) at 240 minutes.
