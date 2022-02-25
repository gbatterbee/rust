use crate::repo;
use async_graphql::*;
#[derive(SimpleObject)]
#[graphql(complex)]
pub struct Task {
    pub id: i32,
    pub completed_on: String,
    pub cost: Option<f32>,
}

#[derive(SimpleObject)]
pub struct TaskItem {
    pub id: i32,
    pub name: String,
    pub cost: f32,
}

#[ComplexObject]
impl Task {
    async fn task_items(&self, ctx: &Context<'_>) -> Result<Vec<TaskItem>> {
        Ok(repo(ctx)
            .tasks()
            .task_items(self.id)
            .await
            .iter()
            .map(|ti| TaskItem {
                id: ti.id,
                name: ti.name.to_string(),
                cost: ti.cost,
            })
            .collect())
    }
}
