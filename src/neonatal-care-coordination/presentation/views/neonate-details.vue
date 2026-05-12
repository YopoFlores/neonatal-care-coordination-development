<script setup>
import { computed, onMounted }
  from 'vue';

import { useRoute }
  from 'vue-router';

import Card from 'primevue/card';
import Tag from 'primevue/tag';

import { useCareCoordinationStore }
  from '../../application/neonatal-care-coordination.store.js';

const route = useRoute();

const store = useCareCoordinationStore();

onMounted(async () => {

  if (!store.carePlans.length) {

    await store.fetchCarePlans();
  }
});

const carePlan = computed(() => {

  return store.carePlans.find(
      plan =>
          String(plan.id) ===
          String(route.params.id)
  );
});

const getSeverity = (priority) => {

  switch (priority) {

    case 'Critical':
      return 'danger';

    case 'High':
      return 'warning';

    default:
      return 'success';
  }
};
</script>

<template>

  <div
      v-if="carePlan"
      class="p-4"
  >

    <Card>

      <template #title>

        <div
            class="flex justify-content-between align-items-center"
        >

                    <span>
                        {{ carePlan.neonateName }}
                    </span>

          <Tag
              :value="carePlan.priorityLevel"
              :severity="
                            getSeverity(
                                carePlan.priorityLevel
                            )
                        "
          />

        </div>

      </template>

      <template #content>

        <p>
          <strong>Risk Level:</strong>
          {{ carePlan.riskLevel }}
        </p>

        <p>
          <strong>Status:</strong>
          {{ carePlan.status }}
        </p>

        <p>
          <strong>Monitoring Frequency:</strong>
          {{ carePlan.monitoringFrequency }}
        </p>

        <p>
          <strong>Next Follow-Up:</strong>
          {{ carePlan.nextFollowUpDate }}
        </p>

        <p>
          <strong>Assigned Pediatrician:</strong>
          {{ carePlan.assignedPediatrician }}
        </p>

      </template>

    </Card>

  </div>

  <div
      v-else
      class="p-4"
  >

    Neonate not found.

  </div>

</template>