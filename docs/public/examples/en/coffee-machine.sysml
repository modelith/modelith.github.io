package CoffeeMachine {
    // Phases: tag elements or packages with @Phase (elements inside a tagged package inherit it)
    metadata def Phase { attribute stage : PhaseKind; }
    enum def PhaseKind { enum StakeholderNeeds; enum SystemRequirements; enum Architecture; enum Verification; }

    requirement def <'U1'> TastyCoffee {
        @Phase { stage = PhaseKind::StakeholderNeeds; }
        doc /* I want to make good coffee quickly */
    }
    requirement def <'S1'> WaterTemperature {
        @Phase { stage = PhaseKind::SystemRequirements; }
        doc /* Keeps the water at 90 to 96 °C while brewing */
    }
    requirement def <'S2'> BrewTime {
        @Phase { stage = PhaseKind::SystemRequirements; }
        doc /* Brews one cup within 60 seconds */
    }
    #derivation dependency from WaterTemperature to TastyCoffee;
    #derivation dependency from BrewTime to TastyCoffee;

    part def Heater { @Phase { stage = PhaseKind::Architecture; } }
    part def TempSensor { @Phase { stage = PhaseKind::Architecture; } }
    part def TempController {
        @Phase { stage = PhaseKind::Architecture; }
        calc power : HeaterPower;
    }
    part def Machine {
        @Phase { stage = PhaseKind::Architecture; }
        part heater : Heater;
        part sensor : TempSensor;
        part controller : TempController;
        flow from sensor to controller;
        flow from controller to heater;
    }
    satisfy WaterTemperature by Machine;

    constraint def TemperatureRange {
        attribute t : Real;
        t >= 90 and t <= 96
    }
    calc def HeaterPower {
        in attribute error : Real;
        return attribute watts : Real = error * 50;
    }

    verification def TemperatureTest {
        @Phase { stage = PhaseKind::Verification; }
        objective { verify WaterTemperature; }
    }
}
