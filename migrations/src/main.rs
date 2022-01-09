use std::env;
use std::fs;
fn main() {
    let path = env::current_dir().unwrap();
    println!("The current directory is {}", path.display());
    for file in fs::read_dir(".").unwrap() {
        println!("{}", file.unwrap().path().display());
    }
}
