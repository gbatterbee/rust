use crate::pool;
use crate::schema::types::tasks::*;
use async_graphql::*;

#[derive(Default)]
pub struct QueryTasks;

#[Object]
impl QueryTasks {
    async fn task(&self, ctx: &Context<'_>, id: i32) -> Result<Task> {
        let task =
            sqlx::query_as::<_, Task>("SELECT id, completed_on, cost from tasks where id = $1;")
                .bind(id)
                .fetch_one(pool(ctx))
                .await
                .unwrap();

        Ok(task)
    }

    async fn tasks(&self, ctx: &Context<'_>) -> Result<Vec<Task>> {
        let tasks = sqlx::query_as::<_, Task>("SELECT id, completed_on, cost from tasks")
            .fetch_all(pool(ctx))
            .await
            .unwrap();

        Ok(tasks)
    }
}
