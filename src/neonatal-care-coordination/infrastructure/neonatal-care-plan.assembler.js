import { NeonatalCarePlan } from "../domain/model/neonatal-care-plan.entity.js";

export class NeonatalCarePlanAssembler {

    static toEntityFromResource(resource) {
        return new NeonatalCarePlan({...resource});
    }

    static toEntitiesFromResponse(response) {
        if(response.status !== 200) {
            console.error(`${response.status} - ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array
            ? response.data : response.data['carePlans'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}