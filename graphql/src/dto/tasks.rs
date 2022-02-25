use sqlx::FromRow;

#[derive(FromRow)]
pub struct TaskData {
    pub id: i32,
    pub completed_on: String,
    pub cost: Option<f32>,
}

#[derive(FromRow)]
pub struct TaskItemData {
    pub id: i32,
    pub name: String,
    pub cost: f32,
}
