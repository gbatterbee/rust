use crate::pool;
use async_graphql::*;
use sqlx::FromRow;
#[derive(SimpleObject, FromRow)]
#[graphql(complex)]
pub struct Task {
    pub id: i32,
    pub completed_on: String,
    pub cost: Option<f32>,
}

#[derive(SimpleObject, FromRow)]
pub struct TaskItem {
    pub id: i32,
    pub name: String,
    pub cost: f32,
}

#[ComplexObject]
impl Task {
    async fn task_items(&self, ctx: &Context<'_>) -> Result<Vec<TaskItem>> {
        let task_items = sqlx::query_as::<_, TaskItem>(
            "SELECT id, name, cost from task_items where task_id = $1;",
        )
        .bind(&self.id)
        .fetch_all(pool(ctx))
        .await
        .unwrap();

        Ok(task_items)
    }
}
