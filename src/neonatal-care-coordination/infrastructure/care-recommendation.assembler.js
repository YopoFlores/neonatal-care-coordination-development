import {CareRecommendation} from "../domain/care-recommendation.js";

export class CareRecommendationAssembler {

    static toEntityFromResource(resource) {
        return new CareRecommendation({...resource});
    }

    static toEntitiesFromResponse(response) {
        if(response.status !== 200) {
            console.error(`${response.status} - ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array
        ? response.data : response.data['recommendations'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}

