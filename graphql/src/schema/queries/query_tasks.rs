use crate::repo;
use crate::schema::types::tasks::*;
use async_graphql::*;

#[derive(Default)]
pub struct QueryTasks;

#[Object]
impl QueryTasks {
    async fn task(&self, ctx: &Context<'_>, id: i32) -> Result<Task> {
        let task = repo(ctx).tasks().find(id).await;
        Ok(Task {
            id: task.id,
            completed_on: task.completed_on,
            cost: task.cost,
        })
    }

    async fn tasks(&self, ctx: &Context<'_>, asset_id: i32) -> Result<Vec<Task>> {
        Ok(repo(ctx)
            .tasks()
            .all(asset_id)
            .await
            .iter()
            .map(|task| Task {
                id: task.id,
                completed_on: task.completed_on.to_string(),
                cost: task.cost,
            })
            .collect())
    }
}
