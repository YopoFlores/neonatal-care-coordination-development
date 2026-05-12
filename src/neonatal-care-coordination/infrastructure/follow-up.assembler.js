import { FollowUp } from "../domain/model/follow-up.entity.js";

export class FollowUpAssembler {

    static toEntityFromResource(resource) {
        return new FollowUp({...resource});
    }

    static toEntitiesFromResponse(response) {
        if(response.status !== 200) {
            console.error(`${response.status} - ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array
            ? response.data : response.data['followUps'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}