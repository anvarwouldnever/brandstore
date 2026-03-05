import { makeAutoObservable } from "mobx";

class Store {
    selectedRegions: string[] = []

    constructor() {
        makeAutoObservable(this)
    }

    setRegions(regions: string[]) {
        this.selectedRegions = regions
    }

    toggleRegion(region: string) {
        if (this.selectedRegions.includes(region)) {
            this.selectedRegions = this.selectedRegions.filter(r => r !== region)
        } else {
            this.selectedRegions.push(region)
        }
    }
}

export const store = new Store()