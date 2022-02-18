use crate::domain::tasks::Task;
use crate::pool;
use crate::schema::assets::*;
use async_graphql::*;

#[derive(Default)]
pub struct AssetsQuery;

#[Object]
impl AssetsQuery {
    async fn assets(&self, ctx: &Context<'_>) -> Result<Vec<Asset>> {
        let assets = sqlx::query_as::<_, Asset>("SELECT id, name from assets")
            .fetch_all(pool(ctx))
            .await
            .unwrap();

        Ok(assets)
    }

    async fn asset(&self, ctx: &Context<'_>, id: i32) -> Result<Asset> {
        let asset = sqlx::query_as::<_, Asset>("SELECT id, name from assets where id = $1;")
            .bind(id)
            .fetch_one(pool(ctx))
            .await
            .unwrap();

        Ok(asset)
    }
}

#[derive(Default)]
pub struct TasksQuery;

#[Object]
impl TasksQuery {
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
