use crate::pool;
use async_graphql::*;

#[derive(Default)]
pub struct MutateTasks;

#[derive(InputObject)]
pub struct NewTask {
    pub asset_id: i32,
    pub name: String,
    pub cost: f32,
}
#[derive(InputObject)]
pub struct NewTaskItem {
    pub asset_id: i32,
    pub name: String,
    pub cost: f32,
}

#[Object]
impl MutateTasks {
    async fn task_add(&self, ctx: &Context<'_>, new_task: NewTask) -> Result<i32> {
        let id = sqlx::query_scalar::<_, i32>(
            "insert into tasks (asset_id, name, cost) values($1, $2, $3) RETURNING id;",
        )
        .bind(new_task.asset_id)
        .bind(new_task.name)
        .bind(new_task.cost)
        .fetch_one(pool(ctx))
        .await
        .unwrap();

        Ok(id)
    }
}
