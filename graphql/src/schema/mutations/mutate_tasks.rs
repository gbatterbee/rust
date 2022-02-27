use crate::{pool, repo};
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
        let tasks_repo = repo(ctx).tasks();
        Ok(tasks_repo
            .add_task(new_task.asset_id, &new_task.name, new_task.cost)
            .await)
    }
}
