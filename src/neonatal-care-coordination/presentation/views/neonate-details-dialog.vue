<script setup>
import Dialog from 'primevue/dialog';
import Card from 'primevue/card';
import Tag from 'primevue/tag';

defineProps({
  visible: Boolean,

  carePlan: Object
});

const emit = defineEmits([
  'update:visible'
]);

const closeDialog = () => {

  emit('update:visible', false);
};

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

  <Dialog
      header="Neonate Clinical Details"
      :visible="visible"
      modal
      :style="{ width: '40rem' }"
      @update:visible="closeDialog"
  >

    <div v-if="carePlan">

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

          <div class="grid">

            <div class="col-12 md:col-6">

              <h3>
                Clinical Information
              </h3>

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

            </div>

            <div class="col-12 md:col-6">

              <h3>
                Follow-Up
              </h3>

              <p>
                <strong>Next Follow-Up:</strong>
                {{ carePlan.nextFollowUpDate }}
              </p>

              <p>
                <strong>Assigned Pediatrician:</strong>
                {{ carePlan.assignedPediatrician }}
              </p>

              <p>
                <strong>Last Review:</strong>
                {{ carePlan.lastReviewDate }}
              </p>

            </div>

          </div>

        </template>

      </Card>

    </div>

  </Dialog>

</template>