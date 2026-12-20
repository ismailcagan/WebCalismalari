namespace TaskManager.Application.Interfaces;

public interface ICommend<TResult> { }

public interface ICommendHandler<TCommand, TResult>
    where TCommand : ICommend<TResult>
{
    Task<TResult> HandleAsync(TCommand command);
}
